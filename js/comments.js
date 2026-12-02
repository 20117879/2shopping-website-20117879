/*let all_comments = localStorage.getItem("user_comments")

    ? JSON.parse(localStorage.getItem("user_comments"))
    : [];


let comments = document.querySelector(".comments")

let submit_button = document.querySelector("#submit_review")


let template = Handlebars.compile(document.querySelector('#comments-template').innerHTML);

let compiledHtml = template(all_comments);
comments.innerHTML = compiledHtml;

const updateComments = () => {
    localStorage.setItem("user_comments", JSON.stringify(all_comments));
    let compiledHtml = template(all_comments);
    comments.innerHTML = compiledHtml;
};

const addComment = (evt) => {
    evt.preventDefault();

    newcomment = {
        name: form.elements.user_name.value,
        review: form.elements.enter_comment.value,
    };

    all_comments.push(newcomment);
    updateComments()
    form.reset
};

submit_button.addEventListener("submit", addComment);


const user_comments = [
    {
        "name": "John",
        "review": "Good website"
    }
]
*/


//Comments Array
let user_comments = localStorage.getItem('all_comments')
? JSON.parse(localStorage.getItem('all_comments')) 
 : [
    {
        "name": "John",
        "review": "Good website",
        "commentTimeStamp": "02/12/2026 at 14:43:00"
    }
];

let forms = document.querySelector('#comments_form')

let user_nickname = document.querySelector("#user_name")

let enter_comment = document.querySelector('#enter_comment')

const submit_button = document.querySelector("#submit_review")
      

// Time and Date
function comment_date() {

        let time = new Date();
        
        return time.toLocaleDateString()

}

        function comment_time() {

        let time = new Date();
        
        return time.toLocaleTimeString()

}



/*Displaying Comments this uses java
const display_comments = () => {
    document.querySelector(".comments").textContent = "";

    user_comments.forEach(all_comments => {

        document.querySelector('.comments').insertAdjacentHTML('beforeend', 
            `<div class="comment">

        <p class="reviewer"> ${all_comments.name}
        <span style="font-style: normal; font-weight: normal; font-size: large; margin-left: 2em">
            ${comment_date()} at ${comment_time()}
        </span></p>
        <p>${all_comments.review}</p>

      </div>`
        )
    })
};*/


//Displaying Comments this uses handlebars and is more efficient than the above code
const display_comments = () => {
//this is the handlebars template that will be used to display the comments
    let template = Handlebars.compile(document.querySelector('#comments-template').innerHTML);
    
    //this is the compiled html that will be used to display the comments with mer
    let compiledHtml = template(user_comments);

    //this is the code that will be used to display the comments in the html
    document.querySelector(".comments").innerHTML = compiledHtml;
}


//Adding New Comment
//this function will be used to add a new comment to the comments array and then display the comments with the current date and time
const addComment = () => {


    newcomment = {
        name: forms.elements.user_name.value, 
        review: forms.elements.enter_comment.value,
        
      commentTimeStamp: `${comment_date()} at ${comment_time()}`
    }


    //Error check

    if(newcomment.name.trim("") === "") {
        newcomment.name = "Unknown user"
    }

    if(newcomment.review.trim("") === "") {
        alert("You can't send an empty comment")
    }

    else {
    user_comments.push(newcomment);
    localStorage.setItem('all_comments', JSON.stringify(user_comments))
    display_comments()
    forms.reset();
    }
}

    forms.addEventListener("click", (evt) => {
        if (evt.target.matches("#delete_comments")) {

            localStorage.removeItem("all_comments")
            display_comments()
        }
    });

display_comments()

submit_button.addEventListener("submit", addComment);
