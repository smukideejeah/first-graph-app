import { RESTDataSource } from "@apollo/datasource-rest";
import User from "../../shared/interfaces/User.interface.js";

export default class extends RESTDataSource{
    override baseURL: string = "https://jsonplaceholder.typicode.com";


    async getUsers(): Promise<User[]>{
        return this.get("/users");
    }
}