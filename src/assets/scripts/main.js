/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

/**
 * Write any other JavaScript below
 */
import { setupNavbarDropdown } from './navbar.js';
import './collapsible.js';
import "@fortawesome/fontawesome-free/css/all.min.css";

document.addEventListener('DOMContentLoaded', () => {
  setupNavbarDropdown();
});

