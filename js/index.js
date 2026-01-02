var fullName = document.getElementById("contactName");
var phoneNum = document.getElementById("contactPhone");
var email = document.getElementById("contactEmail");
var address = document.getElementById("contactAddress");
var gMember = document.getElementById("floatingSelect");
var notes = document.getElementById("floatingTextarea");
var checkFav = document.getElementById("checkfav");
var checkEmer = document.getElementById("checkemer");
var searchInput = document.getElementById("searchvalue");
var currentIndex = null
var contactList = [];

if (localStorage.getItem("contacts")) {
    contactList = JSON.parse(localStorage.getItem("contacts"));
   displacyContact();
}

function addcontact() {
     
        if (!validateContactName()) {
        return; 
    }
        var contactInfo = {
            name: fullName.value,
            number: phoneNum.value,
            emailadd: email.value,
            place: address.value,
            gselect: gMember.options[gMember.selectedIndex].text,
            comments: notes.value,
            isFav: checkFav.checked,
            isEmer: checkEmer.checked
        };
        if (currentIndex !== null) {
        updatedContact(currentIndex);
        } else {
        contactList.push(contactInfo);
        }
        localStorage.setItem("contacts", JSON.stringify(contactList));
        var modalEl = document.getElementById("addContactModal");
        var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.hide();
        Swal.fire({
          title: "Added",
          text: "Contact has been added successfully.",
          icon: "success",
          showConfirmButton: false,
            timer: 1500
          });

         displacyContact();
        favContact();
        emerContact();
        resetform();   
        currentIndex = null    
        
    }

function validateContactName() {
    var validationName = document.getElementById("nameNotValid");
    var value = fullName.value.trim();
    var regex = /^[A-Za-z ]{2,50}$/;

    if (regex.test(value)) {
        validationName.classList.add("d-none");
        fullName.style.borderColor = ""; 
        fullName.style.boxShadow = "none";
        return true;
    } else {
        validationName.classList.remove("d-none");
        fullName.style.borderColor = "#FB2C36";
        fullName.style.boxShadow = "0 0 2px #FB2C36";
        return false;
    }
}

function validateContactNumber() {
    var validationNum = document.getElementById("numNotValid");
    var value = phoneNum.value.trim();
    var regex = /^01[0-25][0-9]{8}$/;

    if (regex.test(value)) {
        validationNum.classList.add("d-none");
        phoneNum.style.borderColor = ""; 
        phoneNum.style.boxShadow = "none";
        return true;
    } else {
        validationNum.classList.remove("d-none");
        phoneNum.style.borderColor = "#FB2C36";
        phoneNum.style.boxShadow = "0 0 1px #FB2C36";
        return false;
    }
}

function resetform() {
    fullName.value = "";
    phoneNum.value = "";
    email.value = "";
    address.value = "";
    gMember.selectedIndex = 0;
    notes.value = "";
    checkFav.checked = false;
    checkEmer.checked = false;
}

function displacyContact() {
    var searchData = searchInput.value.toLowerCase();
    var cartona = "";

    for (let i = 0; i < contactList.length; i++) {

        if (
            contactList[i].name.toLowerCase().includes(searchData) ||
            contactList[i].emailadd.toLowerCase().includes(searchData) ||
            contactList[i].number.includes(searchData)
        ) {

            cartona += `
    <div class="col-12 col-md-6 col-lg-6 mt-3 mb-3">
  <div class="rounded-4 shadow-sm bg-white">
    <div class="row g-3 ps-3 align-items-center position-relative">
      <div class="col-auto rounded-4 p-1">
        <div class="text-white d-flex align-items-center justify-content-center"
             style="width:50px; height:50px; font-weight:bold; font-size:1.5rem;">
          ${contactList[i].name.charAt(0).toUpperCase()}
        </div>
      </div>
      <div class="col ms-3">
        <h6 class="mb-0 fw-semibold">${contactList[i].name}</h6>
        <p class="mb-0 text-muted small mt-1">
          <i class="fa-solid fa-phone" id="call-icon"></i>
          <span class="ms-1">${contactList[i].number}</span>
        </p>
        <div class="fav-position position-absolute justify-content-center align-items-center
     ${contactList[i].isFav ? 'd-flex' : 'd-none'}">
  <i class="${contactList[i].isFav  ? 'fa-solid fa-star text-white' 
    : 'fa-regular fa-star'}">
   </i>
    </div>
      <div class="emer-position position-absolute justify-content-center align-items-center ${contactList[i].isEmer ? 'd-flex' : 'd-none'}">
      <i class="${contactList[i].isEmer ? 'fa-solid fa-heart-pulse text-white' : 'fa-regular fa-heart-pulse'}"></i>
     </div>

      </div>
    </div>
    <div class="mt-3 pt-2">
      <div class="body-info ps-3"> 
        <p class="mb-1" id="p-email"> 
          <i class="fa-solid fa-envelope"></i> 
          <span class="ms-1">${contactList[i].emailadd}</span>
        </p> 
        <p class="mb-1" id="p-address">
          <i class="fa-solid fa-location-dot"></i> 
          <span class="ms-1">${contactList[i].place}</span>
        </p> 
        <div class="d-flex gap-2 mt-2">
          <span id="g-member">${contactList[i].gselect}</span> 
          <span class="d-none" id="emer-member"> 
            <i class="fa-solid fa-heart-pulse">${contactList[i].isEmer}</i>
          </span> 
        </div>
      </div>
    </div>
    <div class="d-flex justify-content-between align-items-center mt-3 border-top bg-light pt-2 rounded-bottom-4">
      <div class="d-flex gap-2  mb-2 ps-2"> 
        <button type="button" class="btn btn-outline-secondary p-3" id="phone-icon">
          <i class="fa-solid fa-phone"></i>
        </button> 
        <button type="button" class="btn btn-outline-secondary p-3" id="msg-icon">
          <i class="fa-solid fa-envelope"></i>
        </button>
      </div>
      <div class="d-flex gap-2  mb-2 pe-2">
          <button onclick="toggleFav(${i}, this)" type="button" class="btn fav-btn text-secondary ${contactList[i].isFav ? 'fav-active' : ''}">
       <i class="fa-star ${contactList[i].isFav ? 'fa-solid text-warning' : 'fa-regular'}"></i>
       </button>
        
        <button onclick="toggleEmer(${i}, this)" type="button" class="btn emer-btn text-secondary ${contactList[i].isEmer ? 'emer-active' : ''}">
       <i class="${contactList[i].isEmer ? 'fa-solid fa-heart-pulse' : 'fa-regular fa-heart'}"></i>
        </button>


        <button onclick="updateContact(${i})" class="btn" id="pen-icon">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button onclick="deleteContact(${i})" class="btn" id="trash-icon">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
  </div>

`
        }
    }

    document.getElementById("contact-detailes-card").innerHTML = cartona;
    document.getElementById("totalnum").innerText = contactList.length;
}

function deleteContact(index) {
        Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contactList));
            displacyContact();
            favContact(); 
            emerContact();

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success",
                showConfirmButton: false,
                timer: 1500
            });
        }
    });
    
}


function updateContact(index) {
    currentIndex = index
    fullName.value = contactList[index].name;
    phoneNum.value = contactList[index].number;
    email.value = contactList[index].emailadd;
    address.value = contactList[index].place;
    notes.value = contactList[index].comments;
    checkFav.checked = contactList[index].isFav;
    checkEmer.checked = contactList[index].isEmer;
    var modal = new bootstrap.Modal(
        document.getElementById("addContactModal")
    );
    modal.show();
}

function updatedContact(currentIndex){
    var contactInfo = {
            name: fullName.value,
            number: phoneNum.value,
            emailadd: email.value,
            place: address.value,
            gselect: gMember.options[gMember.selectedIndex].text,
            comments: notes.value,
            isFav: checkFav.checked,
            isEmer: checkEmer.checked
        };
        contactList.splice(currentIndex,1,contactInfo)
         localStorage.setItem("contacts", JSON.stringify(contactList));
             displacyContact();
             favContact();
             emerContact();

}

function favContact() {
    var cartona = "";
    var favCount = 0;

    for ( i = 0; i < contactList.length; i++) {
        if (contactList[i].isFav === true) {
            favCount++;

            cartona += `
            <div class="card-changes-body d-flex justify-content-between bg-light p-2 rounded-3 mb-2">
              <div class="favcontact-header d-flex pt-2">
                <div class="border-favicon d-flex align-items-center justify-content-center">
                  <div class="favcontact-letter text-white fw-semibold d-flex align-items-center justify-content-center">
                    ${contactList[i].name.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div class="fav-contactinfo ms-2">
                  <p class="mb-0 fw-semibold">
                    ${contactList[i].name}
                    <br>
                    <span class="text-secondary small">${contactList[i].number}</span>
                  </p>
                </div>
              </div>

              <div class="favcontact-header-icon d-flex align-items-center">
                <div class="phonecall-icon">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </div>
            </div>
            `;
        }
    }

    if (favCount === 0) {
        cartona = `<h6 class="text-center text-secondary">No favorites yet</h6>`;
    }

    document.getElementById("favCard").innerHTML = cartona;
    document.getElementById("favnum").innerText = favCount;
}



function toggleFav(index, btn) {
  contactList[index].isFav = !contactList[index].isFav;
  if(contactList[index].isFav){
    btn.classList.add("fav-active");
  } else {
    btn.classList.remove("fav-active");
  }

  localStorage.setItem("contacts", JSON.stringify(contactList));
  displacyContact();
  favContact();
}

function emerContact() {
    var cartona = "";
    var emerCount = 0;

    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isEmer === true) {
            emerCount++;

            cartona += `
            <div class="card-changes-body-emer d-flex justify-content-between bg-light p-2 rounded-3 mt-2">
              <div class="emercontact-header d-flex pt-2">
                <div class="border-emericon">
                  <div class="favcontact-letter justify-content-center align-items-center text-white ">
                    ${contactList[i].name.charAt(0).toUpperCase()}
                  </div>
                </div>
               
               <div class="emer-contactinfo ms-2">
                <p class="mb-0 fw-semibold">${contactList[i].name} <br> <span class="text-secondary small">${contactList[i].number}</span></p>
                </div>
              </div>
              <div class="emercontact-header-icon d-flex align-items-center ">
               <div class="phonecall-icon">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </div>
            </div>
            `;
        }
    }

    if (emerCount === 0) {
        cartona = `<h6 class="mt-4 text-center"><span id="emerg-changes">No emergency contacts</span></h6>`;
    }

    document.getElementById("emerCard").innerHTML = cartona;
    document.getElementById("emrnum").innerText = emerCount;
}


function toggleEmer(index,btn) {
  contactList[index].isEmer = !contactList[index].isEmer;
  if(contactList[index].isEmer){
    btn.classList.add("emer-active");
  } else {
    btn.classList.remove("emer-active");
  }

  localStorage.setItem("contacts", JSON.stringify(contactList));
  displacyContact();
  favContact();       
  emerContact();    
}

