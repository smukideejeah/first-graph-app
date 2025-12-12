import UserRepository from "../../modules/User/User.repository.js";

export default interface ApolloServerConfig{
    token: string;
    dataSources: {
        usersApi: UserRepository;
    }
}