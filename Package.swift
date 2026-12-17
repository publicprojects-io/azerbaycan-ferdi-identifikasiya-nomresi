// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "azerbaycan-ferdi-identifikasiya-nomresi-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi", targets: ["PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi"]),
    ],
    targets: [
        .target(name: "PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi", path: "implementations/swift/Sources/PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi"),
        .testTarget(name: "PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresiTests", dependencies: ["PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresi"], path: "implementations/swift/Tests/PublicProjectsAzerbaycanFerdiIdentifikasiyaNomresiTests"),
    ]
)
