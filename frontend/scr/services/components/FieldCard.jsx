import React from 'react';
import { Link } from 'react-router-dom';

export default function FieldCard({ field }){
  return (
    <div className="card">
      <img className="field-img" src={field.images?.[0] || '/assets/field-placeholder.jpg'} alt={field.name} />
      <h3>{field.name}</h3>
      <div className="small">{field.location}</div>
      <div style={{marginTop:8}}>Price/hour: <b>{field.pricePerHour} birr</b></div>
      <div style={{marginTop:10}}>
        <Link to={`/booking?fieldId=${field._id}`}>
          <button className="btn">Book Now</button>
        </Link>
      </div>
    </div>
  );
}
