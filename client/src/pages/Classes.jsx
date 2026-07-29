import { useState } from "react";

import { useQuery } from "@tanstack/react-query";

import api from "../api";

import { Link } from "react-router-dom";

export default function Classes(){

const [page,setPage]=useState(1);

const [search,setSearch]=useState("");

const [category,setCategory]=useState("");

const {data={total:0,classes:[]}}=useQuery({

queryKey:["classes",page,search,category],

queryFn:async()=>{

const res=await api.get("/classes",{

params:{

page,

limit:6,

search,

category

}

});

return res.data;

}

});

const pages=Math.ceil(data.total/6);

return(

<div>

<h1 className="text-5xl font-bold mb-10">

All Classes

</h1>

<div className="flex flex-col md:flex-row gap-5 mb-10">

<input

className="input input-bordered"

placeholder="Search..."

value={search}

onChange={e=>{

setPage(1);

setSearch(e.target.value);

}}

/>

<select

className="select select-bordered"

value={category}

onChange={e=>{

setPage(1);

setCategory(e.target.value);

}}

>

<option value="">All</option>

<option value="Yoga">Yoga</option>

<option value="Cardio">Cardio</option>

<option value="Strength">Strength</option>

</select>

</div>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{

data.classes.map(item=>(

<div

key={item._id}

className="card bg-base-200 shadow"

>

<figure>

<img src={item.image}/>

</figure>

<div className="card-body">

<h2 className="card-title">

{item.title}

</h2>

<p>

Trainer : {item.trainerName}

</p>

<p>

{item.category}

</p>

<p>

${item.price}

</p>

<Link

to={`/details/${item._id}`}

className="btn btn-primary"

>

View Details

</Link>

</div>

</div>

))

}

</div>

<div className="flex justify-center mt-10 gap-2">

{

Array.from({length:pages},(_,i)=>

<button

key={i}

className={`btn ${page===i+1?"btn-primary":""}`}

onClick={()=>setPage(i+1)}

>

{i+1}

</button>

)

}

</div>

</div>

);

}