<script lang="ts">

    import { NotificationType } from "../NotificationType";
    import { slide } from "svelte/transition";

    export let notificationType: NotificationType;
    export let message: String;
</script>

<div class="w-full h-full p-1 pl-2 overflow-y-hidden overflow-x-auto rounded-md {notificationType === NotificationType.CRITICAL ? 'bg-critical' : notificationType === NotificationType.WARNING ? 'bg-warn' : 'bg-success'}"
     in:slide={{ axis: 'x', duration: 1000 }} out:slide={{ axis: 'x', duration: 1000 }}>
    <p class="text-text-dark">{message}</p>
</div>