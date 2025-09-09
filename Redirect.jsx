import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getURL, addClick } from './URLData';
import log from './Log';
export default function Redirect() {
  const {code}=useParams();
  const navigate=useNavigate();
  const token=localStorage.getItem('auth_token');
  useEffect(()=>{
    const data=getURL(code);
    if (!data){
      alert('Code not found!');
      log('frontend','warn','hook','Redirect failed: code not found',token);
      navigate('/');
      return;
    }
    if (new Date()>new Date(data.expire)) {
      alert('Link expired!');
      log('frontend','warn','hook','Redirect failed: link expired',token);
      navigate('/');
      return;
    }
    addClick(code);
    log('frontend','info','hook','Redirecting to ${data.url}',token);
    window.location.href=data.url;
  },[code,navigate,token]);
  return <div>Redirecting...</div>;
}