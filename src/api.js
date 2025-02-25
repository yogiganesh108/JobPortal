export function callApi(reqmethod, url, data, responseHandler) {
    var option;

    if (reqmethod === 'GET' || reqmethod === 'DELETE') {
        option = { method: reqmethod, headers: { 'Content-Type': 'application/json' } };
    } else {
        option = { method: reqmethod, headers: { 'Content-Type': 'application/json' }, body: data };
    }

    console.log("API Request:", { url, option }); // Log the API request details

    return fetch(url, option)
        .then(response => {
            if (!response.ok) {
                throw new Error(response.status + ' ' + response.statusText);
            }
            // Check if the response is JSON
            const contentType = response.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                return response.json(); // Parse JSON response
            } else {
                return response.text(); // Parse text response
            }
        })
        .then(data => responseHandler(data))
        .catch(error => {
            console.error("API Error:", error); // Log any errors
            alert(error);
        });
}