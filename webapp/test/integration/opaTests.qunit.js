/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/dealerships/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
