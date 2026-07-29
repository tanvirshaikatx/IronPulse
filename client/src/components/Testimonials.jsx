const reviews = [

{
name:"Sarah Johnson",
role:"Fitness Enthusiast",
review:"IronPulse completely changed my lifestyle. Booking classes is incredibly easy.",
rating:5
},

{
name:"Michael Lee",
role:"CrossFit Athlete",
review:"The trainers are fantastic and the community keeps me motivated every day.",
rating:5
},

{
name:"Emma Wilson",
role:"Yoga Student",
review:"Beautiful platform with amazing instructors and flexible schedules.",
rating:5
}

];

export default function Testimonials(){

return(

<section className="py-20">

<div className="text-center mb-12">

<div className="badge badge-secondary badge-lg">

Testimonials

</div>

<h2 className="text-5xl font-black mt-4">

What Our Members Say

</h2>

</div>

<div className="grid lg:grid-cols-3 gap-8">

{

reviews.map((review,index)=>(

<div
key={index}
className="card bg-base-200 shadow-xl">

<div className="card-body">

<div className="rating">

{

Array.from({length:5},(_,i)=>

<input
key={i}
type="radio"
className="mask mask-star-2 bg-warning"
checked={i<review.rating}
readOnly
/>

)

}

</div>

<p className="italic">

"{review.review}"

</p>

<div className="divider"></div>

<h3 className="font-bold">

{review.name}

</h3>

<p className="opacity-70">

{review.role}

</p>

</div>

</div>

))

}

</div>

</section>

);

}