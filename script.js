   const upcomingappointments = [
    { imgSrc:"https://snibbs.co/cdn/shop/articles/What_are_the_Challenges_of_Being_a_Doctor.jpg?v=1684314843",
      name: "Dr. Sumit Raut",
      specialty: "MBBS,MD(General Physician)",
      experience: "8 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Video Call",
      status: "Confirmed",
      payment: "Pending",
      time: "10:00 AM",     
      date:"28 August 25"

    },
    { imgSrc:"https://t4.ftcdn.net/jpg/02/60/04/09/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg",
      name: "Dr. Kunal Patil",
      specialty: "MBBS,MD(Heart Specialist)",
      experience: "10 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Offline",
      status: "Confirmed",
      payment: "Pending",
      time: "11:00 AM",     
      date:"28 August 25"

    },
    { imgSrc:"https://images.theconversation.com/files/304957/original/file-20191203-66986-im7o5.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=926&fit=clip",
      name: "Dr. Aditi Mone",
      specialty: "MBBS,MD(Child Specialist)",
      experience: "6 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Audio Call",
      status: "Pending",
      payment: "Paid",
      time: "12:00 PM",
      date:"28 August 25"

    },
     { imgSrc:"https://snibbs.co/cdn/shop/articles/What_are_the_Challenges_of_Being_a_Doctor.jpg?v=1684314843",
      name: "Dr. Sumit Raut",
      specialty: "MBBS,MD(General Physician)",
      experience: "8 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Video Call",
      status: "Confirmed",
      payment: "Pending",
      time: "10:00 AM",
     date:"28 August 25"

    },]


const pastAppoinments=[{
     imgSrc:"https://t4.ftcdn.net/jpg/03/05/41/27/360_F_305412791_XRNiWaFCREjLLpSQfj0e736foBoYXXYv.jpg",
      name: "Dr. Nikhilesh Tiwari",
      specialty: "MBBS,MD(General Physician)",
      experience: "8 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Video Call",
      status: "Confirmed",
      payment: "Paid",
      time: "10:00 AM",
      date:"25 August 25"
    },
    { imgSrc:"https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
      name: "Dr. Rizwan Khan",
      specialty: "MBBS,MD(Heart Specialist)",
      experience: "10 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Offline",
      status: "Confirmed",
      payment: "Paid",
      time: "11:00 AM",
       date:"25 August 25"

    },
    { imgSrc:"https://t3.ftcdn.net/jpg/03/13/77/82/360_F_313778250_Y0o5can6MA490Nt7G6p03Zfu5fKmWCIv.jpg",
      name: "Dr. Amita Joshi",
      specialty: "MBBS,MD(Child Specialist)",
      experience: "6 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Audio Call",
      status: "Confirmed",
      payment: "Paid",
      time: "12:00 PM",
       date:"25 August 25"

    },
          
    { imgSrc:"https://www.shutterstock.com/image-photo/head-shot-woman-wearing-white-600nw-1529466836.jpg",
      name: "Dr.  Naina Bhatia",
      specialty: "MBBS,MD(General Physician)",
      experience: "10 Years Experience",
      rating: "4.1/5 (2,345)",
      type: "Video Call",
      status: "Paid",
      payment: "Paid",
      time: "10:00 AM",
      date:"25 August 25"

    },
];


const  upcomingapp=document.querySelector(".Btn1");
const pastApp=document.querySelector(".Btn2");
let container = document.querySelector("#appointmentsRow");
const title=document.querySelector(".appoinment-title");
const appdate=document.querySelector(".appoinment-date")

const renderAppoinments=((list)=>{
  container.innerHTML="",
 list.forEach((app)=>{
    const cardWrapper=document.createElement('div');
    cardWrapper.className="col-md-6 mb-2";

    const card = document.createElement("div");
    card.className="card shadow-lg d-flex";

    const cardbody=document.createElement('div');
    cardbody.className="d-flex px-3 align-items-center";
    
     const img=document.createElement("img");
  img.style="width: 100px; height: 100px; object-fit: cover; margin-bottom:10px";
  img.src=app.imgSrc;
  img.alt="";

  const bodycontent =document.createElement("div");
  bodycontent.className="mx-2 mt-2"
  
const name =document.createElement("h4");
name.textContent=app.name;
name.classList="mb-1";

const specialty = document.createElement("p");
specialty.textContent=app.specialty;
specialty.classList='fw-light mb-1'

const experience=document.createElement("p");
experience.textContent=app.experience;
experience.className="experience"
experience.className="experience mb-1";


const rating  = document.createElement("p");
rating.textContent=app.rating;
rating.className="text-warning "

bodycontent.append(name,specialty,experience,rating);


const payspan =document.createElement("span");
payspan.className='pay'
let paymentIcon=' ';
if(app.payment==="Pending"){
paymentIcon='<i class="bi bi-clock mx-2"></i>';
}
else if(app.payment==="Paid"){
  paymentIcon='<i class="bi bi-check-circle-fill text-success mx-2"></i>';

}

payspan.innerHTML=`${paymentIcon}Payment ${app.payment}`;

cardbody.append( img, bodycontent, payspan);

const bottomdiv =document.createElement("div");
bottomdiv.className="d-flex align-items-center text-center";

const VideoCall = document.createElement("p");
VideoCall.className="ms-4 me-4";
let iconClass="bi bi-camera-video-fill text-primary mx-2 fs-4";
if(app.type ==="Offline")iconClass="bi bi-person-fill text-success mx-2 fs-4";
if(app.type==="Audio Call")iconClass="bi bi-telephone-fill text-warning mx-2 fs-4" ;

VideoCall.innerHTML=`<i class="${iconClass}"></i>${app.type} - <span class="text-${app.status==='Confirmed'? 'success':'warning'}">${app.status}</span>`;

const date=document.createElement("p");
date.className="mx-4"
date.innerHTML=`<i class ="bi bi-calendar-event-fill text-success mx-2 fs-4  "></i>${app.date}`;

const time=document.createElement("p");
time.className="mx-4"
time.innerHTML=`<i class="bi bi-clock-fill text-primary mx-2 fs-4"></i>${app.time}`;

bottomdiv.append(VideoCall,date,time);



card.append(cardbody,bottomdiv);
cardWrapper.appendChild(card);
container.appendChild(cardWrapper);

})

});





upcomingapp.classList.add("active-btn");
pastApp.classList.add("inactive-btn");
renderAppoinments(upcomingappointments);
upcomingapp.addEventListener("click",function(){
  title.textContent="Upcoming Appoinments";
  appdate.textContent="Today -28 August 2025";
  upcomingapp.classList.add('active-btn');
  upcomingapp.classList.remove('inactive-btn');

pastApp.classList.add('inactive-btn');
pastApp.classList.remove('active-btn');


  renderAppoinments(upcomingappointments);

});

pastApp.addEventListener("click",function(){
  title.textContent="Past Appoinments";
  appdate.textContent="Monday -25 August 2025"
  pastApp.classList.add('active-btn');
pastApp.classList.remove('inactive-btn');
  upcomingapp.classList.add('inactive-btn');
  upcomingapp.classList.remove('active-btn');

  renderAppoinments(pastAppoinments);



})



