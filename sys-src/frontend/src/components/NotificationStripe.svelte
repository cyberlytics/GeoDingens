<script lang="ts">

    import { NotificationType } from "../NotificationType";
    import Notification from "./Notification.svelte";
    import {notification} from "../stores";

    let timeout;
    $: {
        if ($notification !== undefined) {

            timeout = setTimeout(() => {
                notification.set(undefined);
            }, 4000)
        }
    }

</script>

<div class="w-full h-full">
    {#if $notification}
        <Notification notificationType={$notification.notificationType} message={$notification.message}></Notification>
    {/if}
</div>