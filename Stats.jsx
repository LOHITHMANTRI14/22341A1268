import {useState,useEffect} from 'react';
import {loadData} from './URLData';
import {Container,Typography} from '@mui/material';
export default function Stats() {
  const [data,setData]=useState({});
  useEffect(()=>{
    setData(loadData());
  },[]);
  return(
    <Container sx={{mt:4}}>
      <Typography variant="h4">Statistics</Typography>
      {Object.keys(data).length===0 ? <p>No URLs found.</p> :
        Object.entries(data).map(([code,info]) => (
          <div key={code} style={{border:'1px solid #ccc',marginTop:'20px',padding:'10px'}}>
            <p>Short URL:<a href={'http://localhost:3000/${code}'} target="_blank">{code}</a></p>
            <p>Original URL:{info.url}</p>
            <p>Created:{new Date(info.created).toLocaleString()}</p>
            <p>Expires:{new Date(info.expire).toLocaleString()}</p>
            <p>Clicks:{info.clicks.length}</p>
          </div>
        ))
      }
    </Container>
  );
}