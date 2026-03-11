import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";

const service = axios.create({
  baseURL: 'https://m1.apifoxmock.com/m1/7679452-7421578-default',
  timeout: 10000
})

service.interceptors.response.use((res: AxiosResponse)=>{
  console.log(res)
  if (res.data.code === 1) {
    return res.data.data
  }
  return Promise.reject(res.data)
}, (err: AxiosError)=>{
  console.log(err)
  return Promise.reject(err)
})

const serviceTT = axios.create({
  baseURL: 'https://open.toutiao.com/content',
  timeout: 10000
})

serviceTT.interceptors.response.use((res: AxiosResponse)=>{
  if (res.data.ret === 0) {
    console.log('网络请求成功:', JSON.stringify(res.data.data))
    return res.data.data
  }
  return Promise.reject(res.data)
}, (err: AxiosError)=>{
  console.log('Response ERROR:', JSON.stringify(err))
  return Promise.reject(err)
})

serviceTT.interceptors.request.use((req: InternalAxiosRequestConfig)=>{
  console.log('Request Data:', JSON.stringify(req))
  return req
}, (err: AxiosError)=>{
  console.log('Request ERROR:', JSON.stringify(err))
  return Promise.reject(err)
})

class HttpClient {
    // 需求：响应数据类型+请求参数类型
  request<Res, Req = Object>(config: AxiosRequestConfig<Req>) {
    return service<null, Res, Req>(config)
  }

  ttRequest<Res, Req = Object>(config: AxiosRequestConfig<Req>) {
    return serviceTT<null, Res, Req>(config)
  }
}

export const http = new HttpClient();