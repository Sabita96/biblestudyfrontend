import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { catchError, map, switchMap, timeout } from "rxjs/operators";
import { SharedEnvironment } from "environments/environment";
import { ApiService } from "../api-service/api.service";
@Injectable({
  providedIn: "root",
})
export class TopicService {
  topics: any = [];

  constructor(private apiService: ApiService, private http: HttpClient) {}

  /** Topics from the backend, or the bundled copy if it is off, down or empty. */
  getTopics(): Observable<any> {
    if (!SharedEnvironment.backendUrl) return this.getBundledTopics();
    return this.http.get<any>(`${SharedEnvironment.backendUrl}topic`).pipe(
      timeout(8000),
      map((res) => res?.data),
      catchError((err) => {
        console.warn("Backend unavailable, showing the bundled topics", err);
        return of(null);
      }),
      switchMap((topics) =>
        topics?.length ? of(topics) : this.getBundledTopics()
      )
    );
  }

  private getBundledTopics(): Observable<any> {
    return this.apiService.get("/json/topics.json", null).pipe(
      map((res: any) => {
        return res.data;
      })
    );
  }

  createSubTopics(payload, id) {
    return this.apiService.put("topic/" + `${id}`, payload).pipe(
      map((res: any) => {
        // return [{}];
        return res;
      })
    );
  }
  createTopic(payload) {
    return this.apiService.post("topic", payload).pipe(
      map((res: any) => {
        // return [{}];
        return res;
      })
    );
  }
  updateTopic(payload, id) {
    return this.apiService.put("topic/" + id, payload).pipe(
      map((res: any) => {
        // return [{}];
        return res;
      })
    );
  }
  // loadMore(): void {

  //   if (this.getNextItems()) {
  //     this.productsSubject.next(this.products);
  //   }
  // }

  // getNextItems(): boolean {
  //   console.log('filter',);

  //   if (this.products.length >= this.allProducts.length) {
  //     return false;
  //   }
  //   console.log('this.allProducts',this.allProducts);
  //   // this.allProducts = this.getSortedProducts()
  //   const remainingLength = Math.min(15, this.allProducts.length - this.products.length);
  //   this.products.push(...this.allProducts.slice(this.products.length, this.products.length + remainingLength));
  //   console.log('this.products',this.products);

  //   return true;
  // }
  getTopicById(id) {
    return this.getTopics().pipe(
      map((topics) => topics.find((topic) => topic._id === id))
    );
  }

  subscribeUser(email) {
    return this.apiService.get("subscriber/verify?email=" + email, null).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
}
