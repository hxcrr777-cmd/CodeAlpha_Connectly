async function load(){const {posts,users}=await api('/feed');
 $('#users').innerHTML=users.map(u=>`<article><b>${esc(u.name)}</b> · ${u.followers} followers · ${u.following} following<p>${esc(u.bio)}</p>${u.id===me?.id?'<button onclick="bio()">Edit bio</button>':`<button onclick="send('/follow',{id:${u.id}})">${u.followed?'Unfollow':'Follow'}</button>`}</article>`).join('')||'<p>Register to be the first member.</p>';
 $('#posts').innerHTML=posts.map(p=>`<article><b>${esc(p.name)}</b><p>${esc(p.text)}</p><button onclick="send('/like',{id:${p.id}})">Like (${p.likes})</button>${p.comments.map(c=>`<div><b>${esc(c.name)}:</b> ${esc(c.text)}</div>`).join('')}<input id="c${p.id}" placeholder="Add a comment"><button onclick="send('/comments',{pid:${p.id},text:$('#c${p.id}').value})">Comment</button></article>`).join('')||'<p>No posts yet. Publish one above.</p>'}
async function send(url,body){await api(url,body);await load()}
function bio(){const b=prompt('Your bio');if(b!==null)send('/bio',{bio:b})}
account();load();
