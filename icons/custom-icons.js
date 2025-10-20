/**
 * Custom icons based on Bootstrap 5
 * These icons were taken from https://icons.getbootstrap.com/. Some have been slightly modified.
 */
const CustomIcons = {
    bell: '<svg xmlns="http://www.w3.org/2000/svg" width="_WIDTH_" height="_HEIGHT_" fill="currentColor" class="prefix__prefix__prefix__bi prefix__prefix__prefix__bi-bell-fill" viewBox="0 0 16 16"><path d="M8 16a2 2 0 002-2H6a2 2 0 002 2M8 1.918l-.797.161A4 4 0 004 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 00-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 111.99 0A5 5 0 0113 6c0 .88.32 4.2 1.22 6"/></svg>',
    bellFill: '<svg xmlns="http://www.w3.org/2000/svg" width="_WIDTH_" height="_HEIGHT_" fill="currentColor" class="prefix__prefix__bi prefix__prefix__bi-bell-fill" viewBox="0 0 16 16"><path d="M8 16a2 2 0 002-2H6a2 2 0 002 2m.995-14.901a1 1 0 10-1.99 0A5 5 0 003 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901"/></svg>',
    bellNotification: '<svg xmlns="http://www.w3.org/2000/svg" width="_WIDTH_" height="_HEIGHT_" fill="currentColor" class="prefix__prefix__bi prefix__prefix__bi-bell-fill" viewBox="0 0 16 16"><path d="M8 16a2 2 0 002-2H6a2 2 0 002 2M8 1.918l-.797.161A4 4 0 004 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 00-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 111.99 0A5 5 0 0113 6c0 .88.32 4.2 1.22 6"/><circle cx="13" cy="4" r="3" fill="red"/></svg>',
    bellNotificationFill: '<svg xmlns="http://www.w3.org/2000/svg" width="_WIDTH_" height="_HEIGHT_" fill="currentColor" class="prefix__bi prefix__bi-bell-fill" viewBox="0 0 16 16"><path d="M8 16a2 2 0 002-2H6a2 2 0 002 2m.995-14.901a1 1 0 10-1.99 0A5 5 0 003 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901"/><circle cx="13" cy="4" r="3" fill="red"/></svg>',

    /**
     * Adds an icon to the element or elements referenced by "selector" parameter.
     * The element or elements must have an attribute named "icon-name" with a valid icon name.
     * Besides, it can be specify the size by the attribute "custom-size".
     * If "custom-size" is omitted or has not a valid integer value, size will be 75% of parent font size.
     * @param {string} selector The reference to an element or elements.
     */
    add: function (selector) {
        const parser = new DOMParser();
        elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            let iconName = element.getAttribute('icon-name');
            if (!this.isValidValue(iconName) || this.exists(iconName)) return;

            let customSize = element.getAttribute('custom-size');
            if (!this.isIntValidValue(customSize)) customSize = '0.75em';

            let customIcon = this[iconName].replace('_WIDTH_', customSize).replace('_HEIGHT_', customSize);
            let svgDoc = parser.parseFromString(customIcon, 'image/svg+xml');
            const svgElement = svgDoc.documentElement;
            element.appendChild(svgElement);
        });
    },
    /**
     * Checks if an icon name exists.
     * @param {string} iconName The icon name to validate.
     */
    exists: function (iconName) {
        this.hasOwnProperty(iconName);
    },
    /**
     * Checks if a value is an valid integer.
     * @param {int} value Integer value to validate.
     * @returns 
     */
    isIntValidValue: function (value) {
        return value != null && value != undefined && !isNaN(parseInt(value)) && parseInt(value) > 0;
    },
    /**
     * Checks if a value is diferent to null and undefined.
     * @param {int} value Value to validate.
     * @returns 
     */
    isValidValue: function (value) {
        return value != null && value != undefined;
    },
};
