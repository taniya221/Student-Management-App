import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewStudent = () => {

  const [data,changeData]=useState(
    [{"Name":"Rahul","Avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10","Class":"MCA","Admission":"Rahul123"},
     {"Name":"Tessa","Avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10","Class":"MCA","Admission":"Tessa123"},
       {"Name":"John","Avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10","Class":"MCA","Admission":"John123"},
       {"Name":"Peter","Avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10","Class":"MCA","Admission":"Peter123"},
       {"Name":"Paul","Avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUeQMEjIo2PlA-me33exSri1ASNCdPMIG2GwwgFPcKw&s=10","Class":"MCA","Admission":"Paul123"},
    ]
  )
  return (
    <div>
 <NavigationBar />
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

<div className="row g-3">
    {data.map(
      (Value,Index)=>{
          return (<div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">

<div className="card">
  <img src={Value.Avatar} className="card-img-top" alt="..."/>
 <div className="card-body">
       <b>Name:</b><p classNme="card-text">{Value.Name}</p>
      <b>Class:</b><p classNme="card-text">{Value.Class}</p>
    <b>Admission:</b><p className="card-text">{Value.Admission}</p>
    <button className="btn btn-success">
     View Details
    </button>
    
  </div>
</div>
 
    </div>)
      }
    )}

</div>
        </div>
    </div>
</div>
    </div>
  )
}

export default ViewStudent