const rates = {plastic:10,paper:5,metal:20,organic:3};
const wasteNames = {plastic:"Plastic waste",paper:"Paper waste",metal:"Metal waste",organic:"Organic waste"};
const listings = [];

document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(link=>link.addEventListener("click",()=>{
  document.getElementById("navLinks").classList.remove("open");
}));

document.getElementById("calculatorForm").addEventListener("submit",event=>{
  event.preventDefault();
  const type=document.getElementById("wasteType").value;
  const quantity=Number(document.getElementById("quantity").value);
  const result=document.getElementById("result");
  if(!type || !Number.isFinite(quantity) || quantity<=0){
    result.style.display="block";
    result.textContent="Please select a waste type and enter a quantity greater than zero.";
    return;
  }
  const total=quantity*rates[type];
  result.style.display="block";
  result.innerHTML=`Estimated value for ${wasteNames[type]} (${quantity.toLocaleString()} kg)<strong>₹${total.toLocaleString("en-IN",{maximumFractionDigits:2})}</strong><span>Demo rate: ₹${rates[type]} per kg. This is an illustrative estimate, not a live market quote.</span>`;
});

document.getElementById("sellerForm").addEventListener("submit",event=>{
  event.preventDefault();
  const photo=document.getElementById("sellerPhoto").files[0];
  if(photo && !photo.type.startsWith("image/")){
    showMessage("Please choose a valid image file.");
    return;
  }
  const listing={
    id:Date.now(),
    name:document.getElementById("sellerName").value.trim(),
    waste:document.getElementById("sellerWaste").value,
    quantity:Number(document.getElementById("sellerQuantity").value),
    village:document.getElementById("sellerVillage").value.trim(),
    price:document.getElementById("sellerPrice").value,
    description:document.getElementById("sellerDescription").value.trim(),
    status:"Pending review"
  };
  if(!listing.name || !listing.waste || !listing.village || !listing.description || listing.quantity<=0){
    showMessage("Please complete all required fields with valid details.");
    return;
  }
  listings.unshift(listing);
  renderListings();
  const message=document.getElementById("sellerMessage");
  message.style.display="block";
  message.textContent="Listing submitted successfully. It is now waiting for mediator review.";
  event.target.reset();
  showMessage("Your waste listing has been submitted.");
  document.getElementById("mediator").scrollIntoView({behavior:"smooth"});
});

function renderListings(){
  const container=document.getElementById("mediatorListings");
  document.getElementById("listingCount").textContent=`${listings.length} listing${listings.length===1?"":"s"}`;
  if(!listings.length){
    container.innerHTML='<div class="empty-state">No seller submissions yet. Add a listing using the form above.</div>';
    return;
  }
  container.innerHTML=listings.map(item=>`
    <article class="listing-row">
      <div><h4>${escapeHTML(item.waste)} · ${item.quantity} kg</h4><p>${escapeHTML(item.description)}</p></div>
      <div><p><strong>Seller</strong></p><p>${escapeHTML(item.name)}</p></div>
      <div><p><strong>Location</strong></p><p>${escapeHTML(item.village)}</p><p>${item.price?`Expected: ₹${Number(item.price).toLocaleString("en-IN")}`:"Price not specified"}</p></div>
      <div><span class="status">${escapeHTML(item.status)}</span><div class="listing-actions" style="margin-top:10px">
        ${item.status==="Pending review"?`<button class="btn btn-primary" onclick="updateListing(${item.id},'Approved')">Approve</button>`:""}
        ${item.status==="Approved"?`<button class="btn btn-primary" onclick="updateListing(${item.id},'Buyer matching')">Find buyer</button>`:""}
        ${item.status==="Buyer matching"?`<button class="btn btn-outline" disabled>Matching started</button>`:""}
        <button class="btn btn-outline" onclick="removeListing(${item.id})">Remove</button>
      </div></div>
    </article>`).join("");
}
function updateListing(id,status){
  const item=listings.find(entry=>entry.id===id);
  if(!item)return;
  item.status=status;
  renderListings();
  showMessage(status==="Approved"?"Listing approved.":"Buyer matching marked as started.");
}
function removeListing(id){
  const index=listings.findIndex(entry=>entry.id===id);
  if(index<0)return;
  listings.splice(index,1);
  renderListings();
  showMessage("Listing removed from this demo dashboard.");
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function showMessage(message){
  document.querySelector(".toast")?.remove();
  const toast=document.createElement("div");
  toast.className="toast";
  toast.textContent=message;
  document.body.appendChild(toast);
  setTimeout(()=>toast.remove(),3200);
}
function openLogin(){document.getElementById("loginModal").style.display="grid";}
function closeLogin(){document.getElementById("loginModal").style.display="none";}
function demoLogin(){
  const role=document.getElementById("demoRole").value;
  closeLogin();
  showMessage(`Demo mode: ${role} selected. Real authentication is not connected.`);
}
document.getElementById("loginModal").addEventListener("click",event=>{
  if(event.target.id==="loginModal")closeLogin();
});
