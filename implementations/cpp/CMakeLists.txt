cmake_minimum_required(VERSION 3.16)

project(azerbaycan_ferdi_identifikasiya_nomresi
  VERSION 0.1.0
  DESCRIPTION "Validate the Personal Identification Number (FIN) of Azerbaijan"
  HOMEPAGE_URL "https://github.com/publicprojects-io/azerbaycan-ferdi-identifikasiya-nomresi/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::azerbaycan_ferdi_identifikasiya_nomresi to get the include path and C++17.
add_library(azerbaycan_ferdi_identifikasiya_nomresi INTERFACE)
add_library(publicprojects::azerbaycan_ferdi_identifikasiya_nomresi ALIAS azerbaycan_ferdi_identifikasiya_nomresi)
target_include_directories(azerbaycan_ferdi_identifikasiya_nomresi INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(azerbaycan_ferdi_identifikasiya_nomresi INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(azerbaycan_ferdi_identifikasiya_nomresi CONFIG REQUIRED) provides publicprojects::azerbaycan_ferdi_identifikasiya_nomresi.
install(TARGETS azerbaycan_ferdi_identifikasiya_nomresi EXPORT azerbaycan_ferdi_identifikasiya_nomresi-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT azerbaycan_ferdi_identifikasiya_nomresi-targets
  FILE azerbaycan_ferdi_identifikasiya_nomresiConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/azerbaycan_ferdi_identifikasiya_nomresi)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_azerbaycan_ferdi_identifikasiya_nomresi tests/test_azerbaycan_ferdi_identifikasiya_nomresi.cpp tests/second_unit.cpp)
    target_link_libraries(test_azerbaycan_ferdi_identifikasiya_nomresi PRIVATE publicprojects::azerbaycan_ferdi_identifikasiya_nomresi)
    set_target_properties(test_azerbaycan_ferdi_identifikasiya_nomresi PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_azerbaycan_ferdi_identifikasiya_nomresi PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_azerbaycan_ferdi_identifikasiya_nomresi PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_azerbaycan_ferdi_identifikasiya_nomresi COMMAND test_azerbaycan_ferdi_identifikasiya_nomresi)
  endif()
endif()
