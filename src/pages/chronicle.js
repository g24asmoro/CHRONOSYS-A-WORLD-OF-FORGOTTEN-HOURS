import { mount } from 'svelte';
import '../app.css';
import Page from './ChroniclePage.svelte';

export default mount(Page, { target: document.getElementById('app') });
