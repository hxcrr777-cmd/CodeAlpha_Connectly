const express=require('express'),{DatabaseSync}=require('node:sqlite');
const app=express(),db=new DatabaseSync('social.db');
app.use(express.json(),express.static('public'));
const {who,need}=require('./auth')(app,db);
db.exec(`CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY,uid INTEGER,text TEXT);
CREATE TABLE IF NOT EXISTS comments(id INTEGER PRIMARY KEY,pid INTEGER,uid INTEGER,text TEXT);
CREATE TABLE IF NOT EXISTS likes(uid INTEGER,pid INTEGER,UNIQUE(uid,pid));
CREATE TABLE IF NOT EXISTS follows(uid INTEGER,target INTEGER,UNIQUE(uid,target))`);
const all=(s,...a)=>db.prepare(s).all(...a),run=(s,...a)=>db.prepare(s).run(...a),clean=v=>String(v||'').trim().slice(0,500);
app.get('/api/feed',(req,res)=>{const me=who(req);res.json({
 posts:all(`SELECT p.*,u.name,(SELECT COUNT(*) FROM likes WHERE pid=p.id) likes FROM posts p JOIN users u ON u.id=p.uid ORDER BY p.id DESC`).map(p=>({...p,comments:all('SELECT c.text,u.name FROM comments c JOIN users u ON u.id=c.uid WHERE pid=?',p.id)})),
 users:all(`SELECT id,name,bio,(SELECT COUNT(*) FROM follows WHERE target=u.id) followers,(SELECT COUNT(*) FROM follows WHERE uid=u.id) following,EXISTS(SELECT 1 FROM follows WHERE uid=? AND target=u.id) followed FROM users u`,me)})});
app.post('/api/posts',need,(req,res)=>{const t=clean(req.body.text);if(!t)return res.status(400).json({error:'Write something first.'});run('INSERT INTO posts(uid,text) VALUES(?,?)',req.uid,t);res.json({})});
app.post('/api/comments',need,(req,res)=>{const t=clean(req.body.text),p=Number(req.body.pid);if(!t||!all('SELECT 1 FROM posts WHERE id=?',p).length)return res.status(400).json({error:'Comment could not be added.'});run('INSERT INTO comments(pid,uid,text) VALUES(?,?,?)',p,req.uid,t);res.json({})});
const toggle=(table,col,uid,v)=>{if(!run(`DELETE FROM ${table} WHERE uid=? AND ${col}=?`,uid,v).changes)run(`INSERT INTO ${table} VALUES(?,?)`,uid,v)};
app.post('/api/like',need,(req,res)=>{toggle('likes','pid',req.uid,Number(req.body.id));res.json({})});
app.post('/api/follow',need,(req,res)=>{const id=Number(req.body.id);if(id!==req.uid)toggle('follows','target',req.uid,id);res.json({})});
app.post('/api/bio',need,(req,res)=>{run('UPDATE users SET bio=? WHERE id=?',clean(req.body.bio),req.uid);res.json({})});
app.listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
