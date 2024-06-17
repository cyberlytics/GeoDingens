import "svelte";
import App from "./App.svelte";
import { INotification, notification, token } from "./stores";
import { NotificationType } from "./NotificationType";

const app = new App({
  target: document.body,
});

// temporare solution
const url: string = "http://localhost:3000/";

//  fetch a new session token
fetch(url + "session/")
  .then(async (response: Response) => {
    if (response.ok) {
      response.json().then((result) => {
        // store token in svelte store
        token.set(result.token);
      });
    } else {
      response.text().then((text: string) => {
        notification.set(new INotification(NotificationType.CRITICAL, text));
      });
    }
  })
  .catch((error: string) => {
    notification.set(
      new INotification(
        NotificationType.CRITICAL,
        "Error 404: Could not connect to server.",
      ),
    );
  });

export default app;
