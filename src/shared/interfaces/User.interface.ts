import Address from "./Address.interface.js"
import Company from "./Company.interface.js"

export default interface User {
    id: number
    name: string
    username: string
    email: string
    address: Address
    phone: string
    website: string
    company: Company
}