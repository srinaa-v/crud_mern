import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useEffect, useState } from 'react';

const API="http://localhost:4000";

function App() {
  const[people,setPeople]=useState([]);
  const[form,setForm]=useState({name:"",age:"",email:"",department:"",phone:"",address:"",year:""});
  const[editId,setEditId]=useState(null);
  const[editForm,seteditForm]=useState({name:"",age:"",email:"",department:"",phone:"",address:"",year:""});

  //create user
  async function load() {
    const res=await axios.get(`${API}/`);
    setPeople(res.data);
  }
  useEffect(()=> {load();},[])
  //create user
  async function addPerson(e) {
    e.preventDefault();
    if(!form.name || !form.age||!form.email||!form.department||!form.phone ||!form.address||!form.year) return alert("Enter name & age & email &department &phone");
    const res=await axios.post(`${API}/`,{
      name: form.name, 
      age: Number(form.age), 
      email:form.email,
      department:form.department,
      phone:Number(form.phone),
      address:form.address,
      year:Number(form.year)
    });
    setPeople([...people,res.data]);
  }
  //edit user
  function startEdit(p){
    setEditId(p._id);
    seteditForm({name:p.name,age:Number(p.age),email:p.email,department:p.department,phone:Number(p.phone),address:p.address,year:Number(p.year)});
  }
  function cancelEdit(){
    setEditId(null);
  }

  //save edit update
  async function saveEdit(id) {
    if(!editForm.name||!editForm.age ||!editForm.email||!editForm.department||!editForm.phone||!editForm.address||!editForm.year)
      return alert("enter name & age") ;
    const res=await axios.put(`${API}/${id}`,{
      name: editForm.name,
      age:Number(editForm.age),
      email:editForm.email,
      department:editForm.department,
      phone:Number(editForm.phone),
      address:editForm.address,
      year:Number(editForm.year)
    });
    setPeople(people.map(p=>(p._id===id? res.data:p)));
    setEditId(null);   
  }

  async function deletePerson(id) {
    try{
      await axios.delete(`${API}/${id}`);
      setPeople(people.filter(p=>p._id !==id)); return alert("Person Deleted Successfully");
    }catch(err){
      alert("Error deleting student:",err.message);
    }
    
  }

  return (
    <div className="container mt-5">
      {/*row for add users*/}
      <div className='row justify-content-center'>
        <div className='col-md-6'>
        <h2 className='text-center mb-4'>Bit Students List</h2>
        <hr />
        <form onSubmit={addPerson}>
          <input type='text' className='form-control mb-3' placeholder='enter name'
           value={form.name} onChange={(e)=> setForm({...form,name:e.target.value})}required />
          <input type='number'className='form-control mb-3' placeholder='enter age'
          value={form.age} onChange={(e)=> setForm({...form,age:e.target.value})}required />
          <input type='text'className='form-control mb-3' placeholder='enter email'
          value={form.email} onChange={(e)=> setForm({...form,email:e.target.value})}required />
          <input type='text'className='form-control mb-3' placeholder='enter department'
          value={form.department} onChange={(e)=> setForm({...form,department:e.target.value})}required />
          <input type='number'className='form-control mb-3' placeholder='enter phone'
          value={form.phone} onChange={(e)=> setForm({...form,phone:e.target.value})}required />
          <input type='text'className='form-control mb-3' placeholder='enter address'
          value={form.address} onChange={(e)=> setForm({...form,address:e.target.value})}required />
          <input type='text'className='form-control mb-3' placeholder='enter year'
          value={form.year} onChange={(e)=> setForm({...form,year:e.target.value})}required />
          <button className='btn btn-primary w-100'>create</button>
        </form>
      </div>
      </div>
      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students list</h3>
            {people.length ===0? (
              <p>no student found.</p>
            ):(
              <table className='table table-bordered table-striped'>
                <thead className='table-dark'>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>email</th>
                    <th>department</th>
                    <th>phone</th>
                    <th>address</th>
                    <th>year</th>
                    <th style={{width:"200px"}}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {people.map(p=>(
                    <tr key={p._id}>
                      {editId ===p._id?(
                        <>
                        <td>
                          <input className='form-control'
                          value={editForm.name}
                          onChange={(e)=>seteditForm({...editForm,name:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.age}
                          onChange={(e)=>seteditForm({...editForm,age:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.email}
                          onChange={(e)=>seteditForm({...editForm,email:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.department}
                          onChange={(e)=>seteditForm({...editForm,department:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.phone}
                          onChange={(e)=>seteditForm({...editForm,phone:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.address}
                          onChange={(e)=>seteditForm({...editForm,address:e.target.value})}/>
                        </td>
                        <td>
                          <input className='form-control'
                          value={editForm.year}
                          onChange={(e)=>seteditForm({...editForm,year:e.target.value})}/>
                        </td>
                        <td>
                          <button className='btn btn-success'onClick={()=>saveEdit(p._id)}>Save</button>
                          <button className='btn btn-secondary'onClick={cancelEdit}>cancel</button>
                        </td>
                        </>
                      ):(
                        <>
                        <td>{p.name}</td>
                        <td>{p.age}</td> 
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                          <button className='btn btn-info' onClick={()=> startEdit(p)}>Edit</button>
                          <button className='btn btn-danger'onClick={()=> deletePerson(p._id)}>Delete</button>
                        </td>
                        </>
                      )}
                    </tr>
                  )
                  )}
                </tbody>
              </table>
            )}
        </div>

      </div>
    </div>
  );
}

export default App;
