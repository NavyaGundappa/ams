<script setup>
    import { FormInput, FormText } from './ui/form';
    import Button from './button.vue';
</script>

<template>
    <form class="flex flex-col">
        <FormInput id="name" placeholder="Enter Name" required>
            Name
        </FormInput>
        <FormInput id="email" type="email" placeholder="Enter Email" required>
            Email
        </FormInput>
        <div class="form-group">
            <FormInput id="subject" placeholder="Enter Subject" required>
                Subject
            </FormInput>
            <FormInput id="phone" placeholder="Enter Phone Number" required>
                Phone
            </FormInput>
        </div>
        <FormText id="message" placeholder="Enter Message" :rows="5" required>
            Message
        </FormText>
        <div class="form-actions">
            <Button type="submit" variant="secondary">Send Your Message</Button>
            <Button type="reset" variant="secondary" outlined>Reset</Button>
        </div>
    </form>
</template>