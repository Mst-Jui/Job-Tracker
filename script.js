
// count 
let interviewList = [];
let rejectedList = [];
let currentStatus = "all-filter-btn";

let totalCount = document.getElementById("total-count");
let interviewCount = document.getElementById("interview-count");
let rejectedCount = document.getElementById("rejected-count");

let allCardSection = document.getElementById("all-cards");

function calculateCount(){
 totalCount.innerText = allCardSection.children.length;
 interviewCount.innerText = interviewList.length;
 rejectedCount.innerText= rejectedList.length;
}
calculateCount();

// available jobs 

let availableJobs = document.getElementById("available-jobs");
function updateAvailableJobs(){
  if(currentStatus === "all-filter-btn"){
  availableJobs.innerText = `${totalCount.innerText} Jobs`
}
  else if(currentStatus === "interview-filter-btn"){
  availableJobs.innerText = `${interviewList.length} / ${totalCount.innerText} Jobs`
}
  else if(currentStatus === "rejected-filter-btn"){
    availableJobs.innerText = `${rejectedList.length} / ${totalCount.innerText} Jobs`
  }
}
updateAvailableJobs()

//  toggle 
let allFilterBtn = document.getElementById("all-filter-btn");
let interviewFilterBtn = document.getElementById("interview-filter-btn");
let rejectedFilterBtn = document.getElementById("rejected-filter-btn");

function toggleStyle(id){
  allFilterBtn.classList.add("bg-white", "text-[#64748B]");
  interviewFilterBtn.classList.add("bg-white", "text-[#64748B]");
  rejectedFilterBtn.classList.add("bg-white", "text-[#64748B]");

  allFilterBtn.classList.remove("bg-[#3B82F6]", "text-white");
  interviewFilterBtn.classList.remove("bg-[#3B82F6]", "text-white");
  rejectedFilterBtn.classList.remove("bg-[#3B82F6]", "text-white");

  let selected = document.getElementById(id);
  currentStatus = id;
  selected.classList.add("bg-[#3B82F6]", "text-white");
  selected.classList.remove("bg-white", "text-[#64748B]");

  // filtering 

  if (id == "interview-filter-btn"){
  allCardSection.classList.add("hidden");
  filterSection.classList.remove("hidden");
  renderInterview();
}

 else if(id == "all-filter-btn"){
  allCardSection.classList.remove("hidden");
  filterSection.classList.add("hidden");
}

 else if (id == "rejected-filter-btn"){
  allCardSection.classList.add("hidden");
  filterSection.classList.remove("hidden");
  renderRejected();
}
updateAvailableJobs();



}

// delegation 
let mainContainer = document.querySelector("main");
mainContainer.addEventListener("click", function(event){
  if(event.target.classList.contains("interview-btn")){
    const parentNode = event.target.parentNode.parentNode;
    const companyName = parentNode.querySelector(".company-name").innerText;
    const position = parentNode.querySelector(".position").innerText;
    const location = parentNode.querySelector(".location").innerText;
    const type = parentNode.querySelector(".type").innerText;
    const salary = parentNode.querySelector(".salary").innerText;
    const status = parentNode.querySelector(".status").innerText;
    const description = parentNode.querySelector(".description").innerText;
    parentNode.querySelector(".status").innerText = "Interview";

    const cardInfo = {
      companyName,
      position,
      location,
      type,
      salary,
      status: "Interview",
      description,
    }
     const companyExist = interviewList.find(item=> item.companyName == cardInfo.companyName);
    if(!companyExist){
      interviewList.push(cardInfo)
    }
    rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName )
    calculateCount();
    updateAvailableJobs()
    
     if(currentStatus == "rejected-filter-btn"){
     renderRejected();
  }

  }

   else if(event.target.classList.contains("rejected-btn")){
    const parentNode = event.target.parentNode.parentNode;
    const companyName = parentNode.querySelector(".company-name").innerText;
    const position = parentNode.querySelector(".position").innerText;
    const location = parentNode.querySelector(".location").innerText;
    const type = parentNode.querySelector(".type").innerText;
    const salary = parentNode.querySelector(".salary").innerText;
    const status = parentNode.querySelector(".status").innerText;
    const description = parentNode.querySelector(".description").innerText;
    parentNode.querySelector(".status").innerText = "Rejected";

    const cardInfo = {
      companyName,
      position,
      location,
      type,
      salary,
      status: "Rejected",
      description,
    }
     const companyExist = rejectedList.find(item=> item.companyName == cardInfo.companyName);
    if(!companyExist){
      rejectedList.push(cardInfo);

       interviewList = interviewList.filter(item => item.companyName != cardInfo.companyName)
    if(currentStatus == "interview-filter-btn"){
      renderInterview();
    }
    calculateCount()
    updateAvailableJobs()
    
    }

  }
  // delete btn active 
  // let delete = document.getElementsByClassName("delete");
  else if(event.target.closest(".delete")){
      const parentNode = event.target.closest(".flex.justify-between");
      const companyName = parentNode.querySelector(".company-name").innerText;

       interviewList = interviewList.filter(item => item.companyName !== companyName);
       rejectedList = rejectedList.filter(item => item.companyName !== companyName);
       parentNode.remove();

    if(currentStatus === "interview-filter-btn"){
      renderInterview();
    }
    else if(currentStatus === "rejected-filter-btn"){
    renderRejected();
    }
    calculateCount()
    updateAvailableJobs()
  }
})


// create HTML file 
let filterSection = document.getElementById("filtered-section");
function renderInterview(){
  filterSection.innerHTML = "";
  // emty 
  if(interviewList.length === 0){
    filterSection.innerHTML = `
      <div class="flex flex-col items-center py-6">
        <img src="img/jobs.png" alt="img">
        <h3 class="font-bold text-2xl text-[#002C5C]">
          No jobs available
        </h3>
        <p class="text-[#64748B]">
          Check back soon for new job opportunities
        </p>
      </div>
    `;
    return;
  }

// emty end 
  for(let interview of interviewList){
    let div = document.createElement("div")
    div.className = ("flex justify-between mt-3 bg-white border border-gray-300 rounded-md p-6");
    div.innerHTML = `
       <div class="left space-y-5">
          <div>
             <p class="company-name text-[18px] font-semibold text-[#002C5C]">${interview.companyName}</p>
             <p class="position text-[#64748B]">${interview.position}</p>
          </div>
          <div class="flex flex-wrap gap-2 text-[#64748B] text-sm md:text-base">
            <p class="location text-[#64748B]">${interview.location}</p>
            <p class="type text-[#64748B]">${interview.type}</p>
            <p class="salary text-[#64748B]">${interview.salary}</p>
          </div>
          <div>
            <p class="status bg-[#EEF4FF] px-3 py-2 inline-block mb-2 text-[#002C5C]">${interview.status}</p>
          <p class="description text-[#323B49]">${interview.description}</p>
          </div>
          <div class="flex gap-4">
            <button class="interview-btn text-[#10B981] border border-[#10B981] rounded-md px-4 py-2">INTERVIEW</button>
            <button class= "rejected-btn text-[#EF4444] border border-[#EF4444] rounded-md px-4 py-2">REJECTED</button>
          </div>
        </div>
        <div class="delete mt-5 text-gray-400"><i class="fa-regular fa-trash-can"></i></div>
        </div>
    `
    filterSection.appendChild(div)
  } 
  
}

function renderRejected(){
  filterSection.innerHTML = "";
  // emty 
  
  if(rejectedList.length === 0){
    filterSection.innerHTML = `
      <div class="flex flex-col items-center py-6">
        <img src="img/jobs.png" alt="img">
        <h3 class="font-bold text-2xl text-[#002C5C]">
          No jobs available
        </h3>
        <p class="text-[#64748B]">
          Check back soon for new job opportunities
        </p>
      </div>
    `;
    return;
  }

  // emty end 
  for(let reject of rejectedList){
    let div = document.createElement("div")
    div.className = ("flex justify-between mt-3 bg-white border border-gray-300 rounded-md p-6");
    div.innerHTML = `
       <div class="left space-y-5">
          <div>
             <p class="company-name text-[18px] font-semibold text-[#002C5C]">${reject.companyName}</p>
             <p class="position text-[#64748B]">${reject.position}</p>
          </div>
          <div class="flex flex-wrap gap-2 text-[#64748B] text-sm md:text-base">
            <p class="location text-[#64748B]">${reject.location}</p>
            <p class="type text-[#64748B]">${reject.type}</p>
            <p class="salary text-[#64748B]">${reject.salary}</p>
          </div>
          <div>
            <p class="status bg-[#EEF4FF] px-3 py-2 inline-block mb-2 text-[#002C5C]">${reject.status}</p>
          <p class="description text-[#323B49]">${reject.description}</p>
          </div>
          <div class="flex gap-4">
            <button class="interview-btn text-[#10B981] border border-[#10B981] rounded-md px-4 py-2">INTERVIEW</button>
            <button class= "rejected-btn text-[#EF4444] border border-[#EF4444] rounded-md px-4 py-2">REJECTED</button>
          </div>
        </div>
        <div class="delete mt-5 text-gray-400"><i class="fa-regular fa-trash-can"></i></div>
        </div>
    `
    filterSection.appendChild(div)
  } 
  
}










