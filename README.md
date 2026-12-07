# PDFViewer Library

Modern Web Browsers all handle displaying of PDFs in a different way, with mobile browsers often choosing to download the file instead. The PDFViewer library allows you to display a PDF inline in a uniform matter on every browser and every device.

PDFViewer can deliver a stored file (e.g. a price list) or a generated document, such as an invoice, interactively created with DataFlex Reports.

There is a DataFlex Learning Center Course available where the DataFlex PDFViewer Library is demonstrated, including how to implement it in your application.

---

## Library Information

This repository contains a Library directory where the source for the PDFViewer library is, and the Demo directory where you can find four versions (for DataFlex 23.0, 24.0, 25.0 and 26.0) of a demo workspace that uses the library.

The demo workspaces depend on the library through their `PdfViewer.sws` file. The library's `AppHtml` files (`PdfViewer` and `ViewerJS`) are only stored in the Library directory and are not duplicated in the demos (they are excluded in `.gitignore`).

### Running the demos

Before running a demo, the library's web files need to be available in the demo's `AppHtml` folder. Add these two folders from `Library\AppHtml` to the `AppHtml` folder of the demo workspace you want to run (for example `Demo\26-0\AppHtml`):

| Folder | Purpose |
| ------ | ------- |
| `PdfViewer` | `WebPdfViewer.js` and `WebPdfViewer.css`, the client side of the `cWebPdfViewer` class |
| `ViewerJS` | the pdf.js viewer that displays the PDF |

For DataFlex 26.0, the WebUI package must also be added to the demo workspace. Adding it automatically creates a `WebUI` folder in the demo's `AppHtml` folder. For pre-26.0 workspaces, make sure the DfEngine folder is part of your workspace's AppHtml.

Then review the demo's `web.config` as it contains the MIME type mappings described in [IIS Configuration (MIME types)](#iis-configuration-mime-types), compile the demo and run it.


### Using PDFViewer in your workspaces

1. Add the appropriate version of the cWebPdfViewer workspace as a library to your workspace, or, for DataFlex 26.0 and later, add the PDFViewer package 

For workspaces prior to 26.0:
2. Copy the contents of the Library's AppHtml folder to your workspace's AppHtml folder
3. Make sure the DfEngine folder is part of your workspace's AppHtml
3. Update your Index.html with the following lines:

	<!-- WebPdfViewer -->
	<script src="PdfViewer/WebPdfViewer.js"></script>
	<link rel="stylesheet" type="text/css" href="PdfViewer/WebPdfViewer.css"/>

4. Review the workspaces's `web.config` to contain the MIME type mappings described in [IIS Configuration (MIME types)](#iis-configuration-mime-types)

Have a look at the code in the demo workspace (Dashboard.vw) for in-code usage.


## PDF.js Version

The viewer in `Library\AppHtml\ViewerJS` is the generic build of [pdf.js](https://github.com/mozilla/pdf.js) 6.5.438 (replacing the old ViewerJS based version). It contains only the files needed to run the viewer:

| Folder | Content |
| ------ | ------- |
| `build` | `pdf.mjs`, `pdf.worker.mjs`, `pdf.sandbox.mjs`, `pdf.renderer.mjs` |
| `web` | `viewer.html`, `viewer.mjs`, `viewer.css` and the `cmaps`, `iccs`, `images`, `locale`, `standard_fonts` and `wasm` folders |

`ViewerJS\index.html` is a small entry page that keeps the original url format (`ViewerJS/#<url>`) working. It forwards to `web/viewer.html?file=<url>`, which is the format the pdf.js viewer expects. `cWebPdfViewer` therefore did not need to change how it loads a PDF.

Note: the viewer shows PDF documents only, the ODF support of the old ViewerJS (webodf) has been removed.

To update pdf.js, build the generic version of pdf.js (`gulp generic`) and replace the files listed above with the new build.


## IIS Configuration (MIME types)

The viewer (`AppHtml\ViewerJS`) is based on pdf.js 6.5.438, which uses file types that IIS does not serve by default (for example `.mjs` and `.wasm`). Without a MIME mapping IIS returns a 404.3 error for these files and the viewer stays blank.

Add the following to the `web.config` in the `AppHtml` folder of your web application, directly inside the `<configuration>` element. The `remove` lines make sure the mappings do not conflict if IIS already defines the type.

```xml
<system.webServer>
    <staticContent>
        <remove fileExtension=".mjs" />
        <mimeMap fileExtension=".mjs" mimeType="text/javascript" />
        <remove fileExtension=".wasm" />
        <mimeMap fileExtension=".wasm" mimeType="application/wasm" />
        <remove fileExtension=".ftl" />
        <mimeMap fileExtension=".ftl" mimeType="text/plain" />
        <remove fileExtension=".bcmap" />
        <mimeMap fileExtension=".bcmap" mimeType="application/octet-stream" />
        <remove fileExtension=".pfb" />
        <mimeMap fileExtension=".pfb" mimeType="application/octet-stream" />
        <remove fileExtension=".icc" />
        <mimeMap fileExtension=".icc" mimeType="application/vnd.iccprofile" />
        <remove fileExtension=".json" />
        <mimeMap fileExtension=".json" mimeType="application/json" />
        <remove fileExtension=".ttf" />
        <mimeMap fileExtension=".ttf" mimeType="font/ttf" />
        <remove fileExtension=".svg" />
        <mimeMap fileExtension=".svg" mimeType="image/svg+xml" />
    </staticContent>
</system.webServer>
```

If your `web.config` already has a `<system.webServer>` element at that level, add the `<staticContent>` block to it instead of creating a second one.


## General Information

| Product  | Version           |
| -------- | ----------------- |
| DataFlex | 23.0, 24.0, 25.0, 26.0 |
