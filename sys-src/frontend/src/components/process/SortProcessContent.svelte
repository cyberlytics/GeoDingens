<script lang="ts">
    export let sortBy: string;
    export let order: string;
</script>

<div>
    <div class="flex flex-row justify-stretch">
        <p class="flex-1">By:</p>
        <p class="flex-1">{sortBy}</p>
    </div>
    <div class="flex flex-row justify-stretch">
        <p class="flex-1">Order:</p>
        <p class="flex-1">{(order === "ascending") ? "aufsteigend" : "absteigend"}</p>
    </div>
</div>