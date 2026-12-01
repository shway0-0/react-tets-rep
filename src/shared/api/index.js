import localAPI from "./lockal";
import serverAPI from "./server";

const isLocal = import.meta.env.VITE_STATIC_BACKEND === 'true'

const tasksApi = isLocal ? localAPI : serverAPI

export default tasksApi