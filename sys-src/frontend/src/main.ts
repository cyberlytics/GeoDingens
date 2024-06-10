import 'svelte'
import App from './App.svelte'
import { token } from './stores'

const app = new App({
    target: document.body
});

// temporare solution
const url: string = "http://localhost:3000/";

//  fetch a new session token
fetch (url + "session/")
    .then((response: Response) => {

        if (response.ok) {
            response.json().then((result) => {

                // store token in svelte store
                token.set(result.token)
            });
        } else {
            console.log("Request was not successfull");
        }

    }).catch((error: string) => {
        console.log("Could not reach server");
});




export default app;