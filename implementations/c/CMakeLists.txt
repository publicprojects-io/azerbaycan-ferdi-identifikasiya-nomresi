# An alternative to the Makefile:
#   cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
cmake_minimum_required(VERSION 3.16)
project(azerbaycan_ferdi_identifikasiya_nomresi LANGUAGES C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

add_library(azerbaycan_ferdi_identifikasiya_nomresi STATIC src/azerbaycan_ferdi_identifikasiya_nomresi.c)
target_include_directories(azerbaycan_ferdi_identifikasiya_nomresi PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
if(NOT MSVC)
  target_compile_options(azerbaycan_ferdi_identifikasiya_nomresi PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
endif()

include(CTest)
if(BUILD_TESTING)
  add_executable(test_azerbaycan_ferdi_identifikasiya_nomresi tests/test_azerbaycan_ferdi_identifikasiya_nomresi.c)
  target_link_libraries(test_azerbaycan_ferdi_identifikasiya_nomresi PRIVATE azerbaycan_ferdi_identifikasiya_nomresi)
  if(NOT MSVC)
    target_compile_options(test_azerbaycan_ferdi_identifikasiya_nomresi PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
  endif()
  add_test(NAME test_azerbaycan_ferdi_identifikasiya_nomresi COMMAND test_azerbaycan_ferdi_identifikasiya_nomresi)
endif()
