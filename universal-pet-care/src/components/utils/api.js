import axios from "axios";

export const api = axios.create({
  baseURL: "http://petclinic-appointmentsystem.ap-south-1.elasticbeanstalk.com/api/v1",
});
