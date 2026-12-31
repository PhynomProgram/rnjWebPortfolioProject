/**
 * This script builds the site navigation. 
 */

// Object constructor for navigation links
function NavLink(nodeText, href, id) {
    this.nodeText = nodeText;
    this.href = href;
    this.id = id;
}

// Instantiate NavLink constructor
const NAVHome = new NavLink('Home', 'index.html', 'navhome');
const NAVSkillSet = new NavLink('Skills', 'skillset.html', 'navskillset');
const NAVProjects = new NavLink('Projects', 'projects.html', 'navprojects');
const NAVThisSite = new NavLink('This Site', 'thissite.html', 'thissite');

// const NAVAboutMe = new NavLink('About Me', 'aboutme.html', 'navaboutme');
// const NAVContact = new NavLink('Contact', 'contactme.html', 'navcontact');

// Array of NavLink objects
ARRAY_NAVLinks = [
    NAVHome, NAVSkillSet, NAVProjects, NAVThisSite
];

// This function builds the site navigation structure and is called after the page loads
function buildNav() {
    let currentURL = window.location.pathname.split("/").pop(); // returns last array object split at "/"
    let ariaClass = '';

    console.log(window.location.href); // returns entire URL
    console.log(window.location.pathname.split('/').pop()); 

    // Assemble nav and ul elements
    const NAV_CONTAINER = document.getElementById('navcontainer');
    NAV_CONTAINER.setAttribute('class', 'nav-container');
    const UL_CONTAINER = document.createElement('ul');

    // Assemble li and a elements using NAVLink constructor
    // NAVLink is represented by objLink callback
    ARRAY_NAVLinks.forEach(objLink => {
        // create li and a elements
        const LI_ELEMENT = document.createElement('li');
        const A_ELEMENT = document.createElement('a');
        
        // append text node to a element
        A_ELEMENT.appendChild(document.createTextNode(objLink.nodeText));

        // Set a element attributes: id, href, class
        A_ELEMENT.setAttribute('id', objLink.id);
        A_ELEMENT.setAttribute('href', objLink.href);
        A_ELEMENT.setAttribute('class', 'nav-text');
        
        // Set current page's aria-current
        if (objLink.href === currentURL) {
            A_ELEMENT.setAttribute('aria-current', 'page');
        }

        // append a and li nodes as child elements
        LI_ELEMENT.appendChild(A_ELEMENT);
        UL_CONTAINER.appendChild(LI_ELEMENT);
    });

    NAV_CONTAINER.appendChild(UL_CONTAINER);
}

document.addEventListener("DOMContentLoaded", buildNav);