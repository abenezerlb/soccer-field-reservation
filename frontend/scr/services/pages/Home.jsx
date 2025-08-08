import React, { useEffect, useState } from 'react';
import FieldCard from '../components/FieldCard';

export default function Home(){
  const [fields, setFields] = useState([]);

  useEffect(()=> {
    // for demo we use static fields; in production fetch from API
    setFields([
      { _id: '1', name: 'Futsal A', location: 'Bole', pricePerHour: 2500, images: ['/assets/field1.jpg']},
      { _id: '2', name: 'Futsal B', location: 'Kazanchis', pricePerHour: 2000, images: ['/assets/field2.jpg']}
    ]);
  },[]);

  return (
    <>
      <div className="header">
        <h1>Book your futsal field in seconds</h1>
        <p className="small">Choose a field, pick a time, and pay with Telebirr, CBE Birr or bank transfer.</p>
      </div>

      <div className="grid">
        {fields.map(f => <FieldCard key={f._id} field={f} />)}
      </div>

      <div className="footer">
        Built with ❤️ — add your contact info here.
      </div>
    </>
  );
}
