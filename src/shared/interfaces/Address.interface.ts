import Geo from "./Geo.interface.js"

export default interface Address {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: Geo
}