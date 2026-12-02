/*
Class:
    df.WebPdfViewer
Extends:
    df.WebIFrame

An extended version of the WebIFrame that allows for viewing PDF's in a uniform fashion
    
Revision:
    2020/01/16  (Henri Reterink, DAE)
        Changed from a technique to actual control.
*/

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

df.WebPdfViewer = function WebPdfViewer(sName, oParent){
    df.WebPdfViewer.base.constructor.call(this, sName, oParent);

    this._sControlClass = "WebPdfViewer";
};

df.defineClass("df.WebPdfViewer", "df.WebIFrame",{
    loadPdf : function(sUrl) {
        // sUrl is relative to AppHtml; viewer.html lives in ViewerJS/web/, hence the ../../
        this.set_psUrl("ViewerJS/web/viewer.html?file=" + encodeURIComponent("../../" + sUrl));
    },

    set_psUrl : async function(sUrl) {
        if(this._eControl){
            if (this.psUrl != "" && sUrl != "") {
                // To load a new PDF we need to first clear the Vieuwer
                // ViewerJS needs a small pause between clearing and loading the new PDF, hence a small sleep is programmed
                this._eControl.src = "";
                await sleep(200);
            }
            this._eControl.src = sUrl;
        }
        this.psUrl = sUrl;
    }
});