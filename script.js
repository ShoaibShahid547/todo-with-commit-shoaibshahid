const addForm = document.querySelector(".add");
const search = document.querySelector(".search input");
const list = document.querySelector(".todos");
const button = document.querySelector(".btn");

let editIndex = null;

// Ye variable is baat ko yaad rakhne ke liye hai ke koi item edit ho raha hai ya nahi.
// Agar editIndex me koi number ho, to iska matlab kisi item ko edit kiya jaa raha hai.
// Agar null hai, to matlab naya item add ho raha hai.

// add todos event
addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  //   Jab user button pe click karta hai (form submit karta hai), to ye event listener trigger hota hai.
  // e.preventDefault(); ka matlab hai page reload na ho jab form submit ho.
  console.log(e.target)
  console.log(list.children)

  const todo = addForm.add.value.trim();
  //   Ye line input field se value uthati hai.
  // .trim() ka matlab hai extra spaces hata dena(start aur end se).

  const items = list.children;
  //   list to-do items ka ul ya ol element hoga.
  // list.children se saare li elements mil jaate hain.

  // let editIndex = 0;
  // console.log(editIndex !== null);   // true ✅ (0 ≠ null)

  // editIndex = null;
  // console.log(editIndex !== null);   // false ❌ (null === null)

  // editIndex = 'null';
  // console.log(editIndex !== null);   // true ✅ ('null' ≠ null)

  // editIndex = undefined;
  // console.log(editIndex !== null);   // true ✅ (undefined ≠ null)

  if (editIndex !== null) { //Yahan check ho raha hai:

    // Agar hum edit kar rahe hain:
    const item = items[editIndex]; //items[editIndex] se woh specific item milta hai jise edit karna hai.

    item.querySelector("span").textContent = todo;
    //querySelector("span") us li ke andar task ka text hai — usko naya text diya ja raha hai.

    button.textContent = "Add Todo";
    // Button ka text "Add Todo" pe wapas set ho raha hai.

  } else {
    if (todo.length) {
      list.innerHTML += `
    <li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${todo}</span>
        <div>
          <i class="fas fa-edit edit"></i>
          <i class="far fa-trash-alt delete"></i>
        </div>
      </li>
  `;

      //   todo.length ka matlab hai text khaali na ho.
      // Agar user ne kuch likha hai, to us input se naya <li> element ban jaata hai, jisme:
      // Task ka text (<span>${todo}</span>)
      // Edit aur delete icons (<i class="...">)

    }
  }

  addForm.reset();


  // editIndex !== null	Purana item update karo
  // editIndex === null	Naya item list me daalo
  // addForm.reset()	Input field ko blank kar do
});

list.addEventListener("click", (e) => {
  // list ek DOM element hai, jisme multiple todo items honge.
  // Jab koi click hota hai list ke andar, ye function chalta hai.
  // e.target woh element hai jis par user ne click kiya.

  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();

    //     Agar click kiya gaya element (e.target) ke class me "delete" hai:
    // To uske grandparent (parentElement.parentElement) ko remove kar diya jata hai.
    // Matlab: Todo item delete ho jata hai DOM se.
  }

  if (e.target.classList.contains("edit")) {
    // Agar click "edit" button pe hua hai to:

    const item = e.target.parentElement.parentElement;
    // item refers to the complete <li> ya list item jise edit karna hai.

    const span = item.querySelector("span");
    const text = span.textContent;
    addForm.add.value = text;

    // List item ke andar ek <span> hoga jisme todo ka text hoga.
    // Ye text form me input field (addForm.add) me bhar diya jata hai — so user can edit it.


    const items = list.children;
    // Sab todo items liye ja rahe hain.

    for (let i = 0; i < items.length; i++) {
      if (item === items[i]) {
        editIndex = i;
        button.textContent = "Edit Todo";
      }
    }
  }

  // Ye loop list me check karta hai ke kaunsa item edit ho raha hai.
  // editIndex me us item ka index store kiya jata hai — taake baad me update kiya ja sake.
  // button.textContent = "Edit Todo" — submit button ka text badal diya jata hai to reflect editing mode.


});

search.addEventListener("keyup", () => {
  //   Jab user search input field mein kuch type karta hai (aur har key release karta hai), yeh function trigger hota hai.
  // keyup event ka matlab: jab key chhodi jaati hai (press nahi, release).
  const items = list.children

  //   list.children se sabhi items milte hain jo list ke andar hain (e.g., <li> elements).
  // items ab ek HTMLCollection hai containing all list items.

  const text = search.value.trim();
  // search.value se input field ka text milta hai.
  // .trim() se text ke aagay ya peechay ke extra spaces hata diye jaate hain.

  for (let i = 0; i < items.length; i++) { //Ye loop har list item ke liye chalega.
    const item = items[i];
    const hasMatch = item.textContent.includes(text);
    // item.textContent se us list item ka pure text milta hai.
    // includes(text) check karta hai kya wo text, user ke search input mein likha hua word contain karta hai ya nahi.
    // Agar mil gaya to hasMatch = true, warna false.


    if (!hasMatch) {
      item.classList.add("filtered");
    } else {
      item.classList.remove("filtered");
    }

//   Agar match nahi mila to:
// filtered class add karo (jisse wo item shayad hide ya blur ho jaye CSS mein)
// Agar match mila to:
// filtered class hata do (taake wo item visible ho jaye)

    console.log(hasMatch);
  }
});
