// A second translation unit that includes the header. The test program links it with
// test_azerbaycan_ferdi_identifikasiya_nomresi.cpp, which proves that every function in the header is inline: a function that
// is not would be defined twice and fail to link.

#include <publicprojects/azerbaycan_ferdi_identifikasiya_nomresi.hpp>

#include <string_view>

bool second_unit_is_valid(std::string_view value);

bool second_unit_is_valid(std::string_view value) {
    return publicprojects::azerbaycan_ferdi_identifikasiya_nomresi::is_valid(value);
}
