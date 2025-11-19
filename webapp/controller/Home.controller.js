sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller, UIComponent) => {
    "use strict";

    return Controller.extend("com.dealerships.controller.Home", {
        onInit() {
        },
        onNavToCustomers() {
            console.log("button pressed");
/*             var oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("Customers"); */

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Customers");
        }
    });
});