export default async function getAuthToken(email, name, rollNo, accessCode, clientID, clientSecret){
  const res=await fetch('http://20.244.56.144/evaluation-service/auth',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      email:email,
      name:name,
      rollNo:rollNo,
      accessCode:accessCode,
      clientID:clientID,
      clientSecret:clientSecret
    })
  });
  const data=await res.json();
  return data.access_token;
}
