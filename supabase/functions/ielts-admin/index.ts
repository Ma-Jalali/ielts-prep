// IELTS Prep · admin: list, add and remove the students who may use the IELTS site (table public.ielts_members).
// Only a caller whose ielts_members row has role 'admin' may use it, with one exception: 'mylook', with which any
// member saves their OWN character (gender, avatar, first language) and nothing else. Accounts are created with the
// service role, so no secret key is ever in the website. The Supabase project is shared with other courses: an email
// that already has an account keeps its password, and removing a student deletes the login only if no other course uses it.
// Each student also has a gender (female, male, nonbinary, unspecified), an avatar (the look of their character on
// the maps: hair, skin, clothes, extras) and a first language (a greeting in it on the home page).
// The avatar also keeps the student's birthday, day and month only ('MM-DD'), set by the teacher: on that day their
// home page opens a birthday card (js/birthday.js).
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const GENDERS = ['female', 'male', 'nonbinary', 'unspecified'];
const gender = (g: unknown) => GENDERS.includes(String(g)) ? String(g) : 'unspecified';
const AV_KEYS = ['skin', 'hair', 'hairColor', 'top', 'outfit', 'glasses', 'beard', 'earrings', 'heritage', 'expression', 'eyes', 'face', 'hat', 'pet', 'carry', 'bg', 'birthday'];
const avatar = (a: any) => { const out: Record<string, string> = {}; if (a && typeof a === 'object') for (const k of AV_KEYS) { const v = a[k]; if (typeof v === 'string' && /^[a-z0-9#-]{1,24}$/i.test(v)) out[k] = v; } if (out.birthday && !/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(out.birthday)) delete out.birthday; return out; };
const lang = (l: unknown) => String(l || '').replace(/[^\p{L} ()-]/gu, '').slice(0, 40);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const url = Deno.env.get('SUPABASE_URL')!, service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: who } = await admin.auth.getUser(token);
  const me = who?.user; if (!me) return json({ error: 'Please sign in again.' }, 401);
  const { data: mine } = await admin.from('ielts_members').select('role').eq('user_id', me.id).maybeSingle();

  let body: any = {}; try { body = await req.json(); } catch { /* empty */ }
  const action = String(body.action || 'list');

  if (action === 'mylook') {   // any member: their own character only (the row is chosen by the signed-in user, never by the request)
    if (!mine) return json({ error: 'You are not a member of this course.' }, 403);
    const { error } = await admin.from('ielts_members').update({ gender: gender(body.gender), avatar: avatar(body.avatar), first_language: lang(body.first_language) }).eq('user_id', me.id);
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true });
  }

  if (mine?.role !== 'admin') return json({ error: 'Only the teacher can manage students.' }, 403);

  if (action === 'list') {
    const { data, error } = await admin.from('ielts_members').select('user_id, email, first_name, role, gender, avatar, first_language, created_at').order('role').order('first_name');
    if (error) return json({ error: error.message }, 500);
    return json({ members: data });
  }

  if (action === 'add') {
    const email = String(body.email || '').trim().toLowerCase(), first = String(body.first_name || '').trim(), password = String(body.password || '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'Please enter a valid email.' }, 400);
    if (!first) return json({ error: 'Please enter the student\'s first name.' }, 400);
    let id = '', existing = false;
    const made = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { first_name: first } });
    if (made.data?.user) id = made.data.user.id;
    else {
      if (password.length < 6 && !/already|registered|exists/i.test(made.error?.message || '')) return json({ error: 'The password needs at least 6 characters.' }, 400);
      for (let page = 1; page <= 20 && !id; page++) {
        const { data } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        const u = data?.users?.find((x) => (x.email || '').toLowerCase() === email); if (u) { id = u.id; existing = true; }
        if (!data?.users?.length || data.users.length < 200) break;
      }
      if (!id) return json({ error: made.error?.message || 'Could not create the account.' }, 400);
    }
    const { error } = await admin.from('ielts_members').upsert({ user_id: id, email, first_name: first, role: 'student', gender: gender(body.gender), avatar: avatar(body.avatar), first_language: lang(body.first_language) }, { onConflict: 'user_id' });
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, user_id: id, existing });
  }

  if (action === 'gender') {
    const id = String(body.user_id || '');
    const { error } = await admin.from('ielts_members').update({ gender: gender(body.gender) }).eq('user_id', id);
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true });
  }

  if (action === 'look') {   // gender, avatar and first language together (the avatar editor)
    const id = String(body.user_id || '');
    const { error } = await admin.from('ielts_members').update({ gender: gender(body.gender), avatar: avatar(body.avatar), first_language: lang(body.first_language) }).eq('user_id', id);
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true });
  }

  if (action === 'password') {
    const id = String(body.user_id || ''), password = String(body.password || '');
    if (password.length < 6) return json({ error: 'The password needs at least 6 characters.' }, 400);
    const { data: m } = await admin.from('ielts_members').select('role').eq('user_id', id).maybeSingle();
    if (!m) return json({ error: 'Not an IELTS student.' }, 404);
    const { data: other } = await admin.from('profiles').select('course').eq('id', id).in('course', ['dec10', 'dec15']).maybeSingle();
    if (other) return json({ error: 'This email also signs in to another course, so its password can only be changed by the student.' }, 400);
    const { error } = await admin.auth.admin.updateUserById(id, { password });
    if (error) return json({ error: error.message }, 400);
    return json({ ok: true });
  }

  if (action === 'rename') {
    const id = String(body.user_id || ''), first = String(body.first_name || '').trim();
    if (!first) return json({ error: 'Please enter a first name.' }, 400);
    const { error } = await admin.from('ielts_members').update({ first_name: first }).eq('user_id', id);
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true });
  }

  if (action === 'remove') {
    const id = String(body.user_id || '');
    if (id === me.id) return json({ error: 'You cannot remove your own account.' }, 400);
    const { data: m } = await admin.from('ielts_members').select('role').eq('user_id', id).maybeSingle();
    if (!m) return json({ ok: true });
    if (m.role === 'admin') return json({ error: 'The teacher account cannot be removed here.' }, 400);
    await admin.from('ielts_members').delete().eq('user_id', id);
    const { data: other } = await admin.from('profiles').select('course').eq('id', id).in('course', ['dec10', 'dec15']).maybeSingle();
    if (!other) await admin.auth.admin.deleteUser(id);   // an IELTS-only login is deleted
    return json({ ok: true, deleted: !other });
  }
  return json({ error: 'Unknown action.' }, 400);
});
