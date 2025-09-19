
$(document).ready(function () {
    $('#country').attr('disabled', true);
    $('#state').attr('disabled', true);
    $('#city').attr('disabled', true);

    const selectedCountry = $('#selectedCountry').val();
    const selectedState = $('#selectedState').val();
    const selectedCity = $('#selectedCity').val();

    LoadCountries(selectedCountry, selectedState, selectedCity);

    $('#country').change(function () {
        var countryId = $(this).val();
        var selectedName = $('#country option:selected').text();
        $('#countryName').val(selectedName);

        if (countryId > 0) {
            LoadState(countryId, null, null);
        } else {
            $('#state').empty().attr('disabled', true).append('<option>--Select State--</option>');
            $('#city').empty().attr('disabled', true).append('<option>--Select City--</option>');
        }
    });

    $('#state').change(function () {
        var stateId = $(this).val();
        var stateName = $('#state option:selected').text();
        $('#StateName').val(stateName);

        if (stateId > 0) {
            LoadCity(stateId, null);
        } else {
            $('#city').empty().attr('disabled', true).append('<option>--Select City--</option>');
        }
    });

    $('#city').change(function () {
        var cityName = $('#city option:selected').text();
        $('#CityName').val(cityName);
    });
});

function LoadCountries(selectedCountry, selectedState, selectedCity) {
    $.ajax({
        url: '/Cascading/GetCountries',
        success: function (response) {
            $('#country').empty().append('<option value="0">--Select Country--</option>');
            if (response && response.length > 0) {
                $.each(response, function (i, data) {
                    $('#country').append('<option value="' + data.id + '">' + data.name + '</option>');
                });

                if (selectedCountry) {
                    $('#country option').filter(function () {
                        return $(this).text().trim() === selectedCountry.trim();
                    }).prop('selected', true);

                    const countryId = $('#country').val();
                    $('#countryName').val(selectedCountry);
                    LoadState(countryId, selectedState, selectedCity);
                }

                $('#country').attr('disabled', false);
            }
        },
        error: function () {
            alert("Error loading countries");
        }
    });
}

function LoadState(countryId, selectedState, selectedCity) {
    $.ajax({
        url: '/Cascading/GetStates?Id=' + countryId,
        success: function (response) {
            $('#state').empty().append('<option value="0">--Select State--</option>');
            if (response && response.length > 0) {
                $.each(response, function (i, data) {
                    $('#state').append('<option value="' + data.id + '">' + data.name + '</option>');
                });

                if (selectedState) {
                    $('#state option').filter(function () {
                        return $(this).text().trim() === selectedState.trim();
                    }).prop('selected', true);

                    const stateId = $('#state').val();
                    $('#StateName').val(selectedState);
                    LoadCity(stateId, selectedCity);
                }

                $('#state').attr('disabled', false);
            }
        },
        error: function () {
            alert("Error loading states");
        }
    });
}

function LoadCity(stateId, selectedCity) {
    $.ajax({
        url: '/Cascading/GetCities?Id=' + stateId,
        success: function (response) {
            $('#city').empty().append('<option value="0">--Select City--</option>');
            if (response && response.length > 0) {
                $.each(response, function (i, data) {
                    $('#city').append('<option value="' + data.id + '">' + data.name + '</option>');
                });

                if (selectedCity) {
                    $('#city option').filter(function () {
                        return $(this).text().trim() === selectedCity.trim();
                    }).prop('selected', true);
                    $('#CityName').val(selectedCity);
                }

                $('#city').attr('disabled', false);
            }
        },
        error: function () {
            alert("Error loading cities");
        }
    });
}


$('form').submit(function (e) {
    let isValid = true;
    let messages = [];

    
    if ($('input[name="gender"]:checked').length === 0) {
        isValid = false;
        messages.push("Please select a gender.");
    }

    
    if ($('input[name="Language"]:checked').length === 0) {
        isValid = false;
        messages.push("Please select at least one language.");
    }

  
    const country = $('#countryName').val()?.trim();
    const state = $('#StateName').val()?.trim();
    const city = $('#CityName').val()?.trim();

    if (!country || country.startsWith("--")) {
        isValid = false;
        messages.push("Please select a country.");
    }
    if (!state || state.startsWith("--")) {
        isValid = false;
        messages.push("Please select a state.");
    }
    if (!city || city.startsWith("--")) {
        isValid = false;
        messages.push("Please select a city.");
    }

 
    if (!isValid) {
        e.preventDefault(); 
        alert(messages.join('\n'));
    }
});
