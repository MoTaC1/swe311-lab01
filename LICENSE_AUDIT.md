# SWE311 LAB EXERCISE 1.1
## License Compliance Audit & SPDX Integration

### 1. Introduction

This report presents a license compliance audit of a Node.js project using Express, Lodash and MySQL2. The purpose is to identify the licenses of the project's direct and transitive dependencies and examine their compatibility with proprietary commercial software.

### 2. Project Dependencies

The following dependencies were installed:

- Express
- Lodash
- MySQL2

### 3. Dependency License Audit Summary

The command `npx license-checker --summary` was executed to inspect the licenses of the installed dependencies and their transitive dependencies.

The actual results obtained were:

| License | Number of Packages |
|---|---:|
| MIT | 69 |
| ISC | 5 |
| Apache-2.0 | 1 |
| BSD-3-Clause | 1 |
| **Total** | **76** |

The audit identified MIT as the most common license among the packages. Other licenses found were ISC, Apache-2.0 and BSD-3-Clause.

These results show that the project uses multiple open-source components with different licensing conditions.

### 4. Comparison of Open-Source Licenses

#### MIT License
MIT is a permissive open-source license. It allows developers to use, modify, distribute and include the software in proprietary commercial products. Users must preserve the original copyright and license notices.

#### Apache License 2.0
Apache 2.0 is a permissive license that allows commercial use, modification and distribution. It also provides an express patent license from contributors. Users must preserve required copyright, license and attribution notices and identify significant changes where applicable.

#### GNU General Public License v3 (GPLv3)
GPLv3 is a strong copyleft license. When a covered derivative work is distributed, the applicable GPL requirements generally require the corresponding source code to be made available under GPLv3. It also includes patent-related provisions.

#### GNU Affero General Public License v3 (AGPLv3)
AGPLv3 is a strong copyleft license similar to GPLv3. However, it includes an additional network-use provision. When a modified version is used over a network, users interacting with it must be offered access to its corresponding source code under the license terms.

### 5. License Compatibility Matrix

| License | Commercial Use | Proprietary Distribution | Copyleft Requirement |
|---|---|---|---|
| MIT | Yes | Yes | No |
| Apache-2.0 | Yes | Yes | No |
| GPLv3 | Yes | Conditional | Strong |
| AGPLv3 | Yes | Conditional | Strong, including network-use obligations |

MIT and Apache-2.0 are generally suitable for proprietary commercial products when their license conditions are followed.

GPLv3 and AGPLv3 require careful compatibility analysis before being incorporated into proprietary software. Their copyleft obligations may affect the licensing and source-code distribution of combined or derivative works.

### 6. Compatibility Issues in Proprietary Commercial Products

Permissive licenses such as MIT and Apache-2.0 generally allow their components to be incorporated into proprietary commercial applications.

However, the organization must preserve applicable copyright notices, license texts and other required notices. Apache-2.0 also contains express patent-related terms and additional conditions.

GPLv3 creates a greater compliance challenge. If a proprietary product forms a derivative or combined work covered by GPLv3, distributing it may require licensing the covered work under GPLv3 and providing corresponding source code.

AGPLv3 presents an additional concern for software offered as a network service. Its network-use provision can require users interacting with a modified AGPL-covered program over a network to receive an opportunity to obtain its corresponding source code.

Therefore, an organization should review the license of every dependency before integrating it into a commercial product.

### 7. Legal and Architectural Implications of Adding an AGPL-3.0 Library

Integrating an AGPL-3.0 library into a proprietary commercial application can create significant legal and architectural challenges.

LEGAL IMPLICATIONS:

1. The organization must determine whether the library and the application form a combined or derivative work under the applicable license.
2. If the AGPL requirements apply, the organization may have to provide corresponding source code under AGPL-3.0.
3. If a modified AGPL program is made available over a network, the network-use provision may require offering its corresponding source code to users interacting with it.
4. The organization must preserve required copyright, license and attribution notices.
5. Failure to comply with applicable license conditions can result in loss of permission to use or distribute the covered software.

ARCHITECTURAL IMPLICATIONS:

1. Developers may need to separate the AGPL library from proprietary application components.
2. Separate processes and clearly defined interfaces may help reduce integration and licensing risks, although separation alone does not guarantee that the components are legally independent.
3. The organization may choose an alternative library with a permissive license.
4. The software architecture may need to be redesigned to avoid creating a combined or derivative work that triggers unwanted licensing obligations.
5. Legal review should be conducted before deployment.

### 8. SPDX Integration

SPDX stands for Software Package Data Exchange. It provides standardized identifiers for software licenses and helps developers communicate license information consistently.

The following SPDX identifier was added to the JavaScript source file:

`// SPDX-License-Identifier: Apache-2.0`

The project also includes:

- LICENSE: Contains the complete Apache License 2.0 text.
- NOTICE: Contains project attribution and licensing information.
- index.js: Contains the SPDX license identifier.

The project license is Apache-2.0. Third-party dependencies remain subject to their own respective licenses.

### 9. Conclusion

The license compliance audit identified 76 packages across four license categories: MIT, ISC, Apache-2.0 and BSD-3-Clause.

The audit demonstrates the importance of understanding open-source licenses before using software in commercial products.

Permissive licenses generally provide greater flexibility for proprietary development, while strong copyleft licenses such as GPLv3 and AGPLv3 may impose additional source-code obligations.

SPDX identifiers, license files and proper attribution notices improve license identification and compliance management.

### 10. GitHub Repository

Repository Name: swe311-lab01

GitHub Repository URL: https://github.com/MoTaC1/sweng-futmswe311-w1-open-source-ecosystems-licensing-653.

### 11. SPDX Verification

The source file index.js contains the following SPDX header:

`// SPDX-License-Identifier: Apache-2.0`

