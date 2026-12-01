CREATE TABLE IF NOT EXISTS sl_users(id text primary key,email text unique not null,name text not null,phone text default '',role text not null,password text not null);
CREATE TABLE IF NOT EXISTS sl_sessions(token text primary key,uid text references sl_users(id),expires timestamptz);
CREATE TABLE IF NOT EXISTS sl_state(id int primary key,body jsonb not null);
CREATE TABLE IF NOT EXISTS sl_reset(email text primary key,code text,expires timestamptz,attempts int default 0);
INSERT INTO sl_state VALUES(1,'{"requests":[],"audit":[],"read":[],"preferences":{}}') ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS sl_avatars(uid text primary key references sl_users(id) on delete cascade,image text not null,updated timestamptz not null default now());
CREATE INDEX IF NOT EXISTS sl_sessions_uid ON sl_sessions(uid);
CREATE TABLE IF NOT EXISTS sl_signup(email text primary key,student_id text not null,name text not null,password text not null,code text not null,expires timestamptz not null,attempts int not null default 0);
