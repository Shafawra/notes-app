const addNotes = document.getElementById("addNotes");
const ul = document.getElementById("noteList");

addNotes.addEventListener("click", () => {
    let li = document.createElement("li");
    
    li.className = "relative rounded-xl p-5 bg-[#3a1c71] shadow-lg shadow-[#1f172e] my-5";
    li.innerHTML = `<textarea class="outline-none w-full min-h-[100px] resize-none "></textarea>

    <button class="delNote absolute right-2 bottom-2 hover:cursor-pointer"><svg  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>`;

    ul.appendChild(li);

    let delNote = li.querySelector(".delNote");

    delNote.addEventListener("click", () => {
        li.remove();
    });

    const reset = document.getElementById("resetNotes");
    reset.addEventListener("click", () => {
        ul.innerHTML = "";
    });

});


