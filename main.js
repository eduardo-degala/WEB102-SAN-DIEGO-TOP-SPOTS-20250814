//HOW TO $.getJSON
//$(document).ready(function() {                            // depracated jQuery 3.0
$(function() {
    $.getJSON("data.json", function(data) {
        var tableBody = $("#topSpotsTable tbody");          // <tbody>

        $.each(data, function(index, spot) {                // loop through data array in the JSON data, removed data.toSpots to only data            
            var row = "<tr>"; 
            row += "<td>" + spot.name + "</td>";
            row += "<td>" + spot.description + "</td>";
            //row += "<td>" + spot.location + "</td>";      // change spot.location to clickable link
            var lat = spot.location[0];                     // data.json, location:[lat,long]
            var long = spot.location[1];                    // template is "https://www.google.com/maps?q=lat,long"
            var mapLink = `https://www.google.com/maps?q=${lat},${long}`; 
            //row += `<td><a href="${mapLink}" target="_blank">View Map</a></td>`; // adding bootstrap button class="btn btn-primary"
            row += `<td><a href="${mapLink}" target="_blank" class="btn btn-primary">View Map</a></td>`;
            row += "</tr>";
            tableBody.append(row);                          // add the new row to the table body
        });
    })
    .fail(function(jqXHR, textStatus, errorThrown) {
        console.error("Error fetching JSON:", textStatus, errorThrown); // log any errors
    });
});

//BOOTSTRAP
//var row = "<tr class="table-striped">"

/*NOTES

//VERSION #1 (works but is only lat/long)
//$(document).ready(function() {                            // depracated jQuery 3.0
$(function() {                                              // truncated, newer version
    $.getJSON("data.json", function(data) {
        var tableBody = $("#topSpotsTable tbody");          // <tbody>

        $.each(data, function(index, spot) {                // loop through data array in the JSON data, removed data.toSpots to only data            
            var row = "<tr>"; 
            row += "<td>" + spot.name + "</td>";
            row += "<td>" + spot.description + "</td>";
            row += "<td>" + spot.location + "</td>";      // change spot.location to clickable link
            //row += '<td><a href="' + spot.location + '" target="_blank">View Map</a></td>';
            //var lat = spot.location[0];
            //var long = spot.location[1];
            //var mapLink = `https://www.google.com/maps?q=${lat},${long}`;
            //row += `<td><a href="${mapLink}" target="_blank">View Map</a></td>`;
            row += "</tr>";
            tableBody.append(row);                          // add the new row to the table body
        });
    })
    .fail(function(jqXHR, textStatus, errorThrown) {
        console.error("Error fetching JSON:", textStatus, errorThrown); // log any errors
    });
});
//END VERSION #1



//OTHER METHOD
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    console.log('JSON data:', data);
    // You can now populate the table with data here
  })
  .catch(error => console.error('Error loading JSON:', error));


//assumed file structured similar, similar array of objects
{
    "topSpots": [
        {
            "name": "Golden Gate Bridge",
            "description": "An iconic suspension bridge.",
            "location": "San Francisco, CA"
        },
        {
            "name": "Yosemite National Park",
            "description": "A beautiful national park known for its waterfalls and giant sequoias.",
            "location": "Sierra Nevada, CA"
        },
        {
            "name": "Hollywood Sign",
            "description": "A landmark representing the American film industry.",
            "location": "Los Angeles, CA"
        }
    ]
}


This code snippet will:
Load data.json: The $.getJSON("data.json", function(data)) call initiates an AJAX request to download the data.json file.
Access "topSpots" array: Once the data is successfully loaded, the data variable will contain the parsed JSON content. The code then accesses the topSpots array from the data object.
Iterate and create rows: The $.each(data.topSpots, function(index, spot)) loop iterates over each 'spot' object within the topSpots array.
Populate row data: Inside the loop, a new table row (<tr>) is built as a string with table data cells (<td>) containing the name, description, and location values from each spot object.
Append to table: The constructed row string is appended to the <tbody> element of the topSpotsTable using tableBody.append(row). 
Note:
Make sure your_script_file.js is in the same directory as your data.json file, or provide the correct path to data.json in $.getJSON.
Error handling is included using the .fail() method to catch and log any issues during the JSON fetching process. 


fetch('data.json')
  .then(response => response.json())
  .then(data => {
    console.log('JSON data:', data);
    // You can now populate the table with data here
  })
  .catch(error => console.error('Error loading JSON:', error));


$(document).ready(function () {
    // write your code here

});


  $(document).ready(function() {
    //$(document).ready(): This ensures that the JavaScript code in main.js runs only after the entire HTML document has been loaded and parsed.
        
        $.getJSON('data.json', function(data) {
        //$.getJSON('data.json', function(data) { ... }):
        //This is the core of the operation. It makes an asynchronous HTTP GET request to data.json.
        //Upon successful retrieval and parsing of the JSON data, the provided callback function is executed, and the parsed JSON object is passed as the data argument.
        // Use $.getJSON to fetch data.json

            console.log("JSON Data:", data);
            // Data successfully loaded
            // Example: Displaying data on the page
            $('#output').text("Name: " + data.name + ", Version: " + data.version);

            // You can now access and use the 'data' object
            // For example, iterate through items:
            data.items.forEach(function(item) {
                console.log("Item:", item.id, item.value);
            });
        })
        .fail(function(jqxhr, textStatus, error) {
        //.fail(function(jqxhr, textStatus, error) { ... }):
        //This chained method allows you to handle potential errors during the AJAX request, such as the file not being found or network issues.
        // Handle any errors during the request
            var err = textStatus + ", " + error;
            console.error("Request Failed: " + err);
        });
    });


$.getJSON method("https://" , function(data) {              //process the retrieved JSON data
    console.log(data);                                      //display specific value
});

$.getJSON method("https://" , function(data) {              //process the retrieved JSON data
    console.log(data);                                      //display specific value
});

//CODE
    {
      "name": "Example Data",
      "version": "1.0",
      "items": [
        {"id": 1, "value": "Item A"},
        {"id": 2, "value": "Item B"}
      ]
    }
*/