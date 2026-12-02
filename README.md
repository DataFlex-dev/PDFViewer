# PDFViewer Library

Modern Web Browsers all handle displaying of PDFs in a different way, with mobile browsers often choosing to download the file instead. The PDFViewer library allows you to display a PDF inline in a uniform matter on every browser and every device.

PDFViewer can deliver a stored file (e.g. a price list) or a generated document, such as an invoice, interactively created with DataFlex Reports.

There is a DataFlex Learning Center Course available where the DataFlex PDFViewer Library is demonstrated, including how to implement it in your application.

---

## Library Information

This repository contains a Library directory where the source for the PDFViewer library is, and the Demo directory where you can find three versions (for DataFlex 23.0, 24.0 and 25.0) of a demo workspace that uses the library.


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
| DataFlex | 23.0, 24.0, 25.0  |
