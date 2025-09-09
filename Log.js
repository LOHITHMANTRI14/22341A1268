export default async function log(stack,level,pkg,message,token){
  try{
    const res=await fetch('http://20.244.56.144/evaluation-service/logs',{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'Authorization':'Bearer ${token}'
      },
      body:JSON.stringify({
        stack:stack,
        level:level,
        package:pkg,
        message:message
      })
    });
    const data=await res.json();
    if (!res.ok){
      console.error('Log failed:',data);
    }
    return data;
  }catch(error){
    console.error('Logging error:',error);
  }
}