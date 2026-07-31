import { Client, TablesDB , Account} from "appwrite";
import conf from "../conf/conf";

const client = new Client();

client
  .setEndpoint(conf.appwriteEndpoint)
  .setProject(conf.appwriteProjectId);

export const DATABASE_ID = conf.appwriteDatabaseId;

const tablesDB = new TablesDB(client);
const account = new Account(client);

export { client, tablesDB, account  };