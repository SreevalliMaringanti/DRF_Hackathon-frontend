import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MarketingLayoutComponent } from "./layouts/marketing-layout/marketing-layout.component";
import { AppLayoutComponent } from "./layouts/app-layout/app-layout.component";
import { AuthGuard } from "./core/guards/auth.guard";
import { RoleGuard } from "./core/guards/role.guard";

const routes: Routes = [
  {
    path: "",
    component: MarketingLayoutComponent,
    loadChildren: () =>
      import("./modules/landing/landing.module").then((m) => m.LandingModule),
  },
  {
    path: "start",
    loadChildren: () =>
      import("./modules/conversational-entry/conversational-entry.module").then(
        (m) => m.ConversationalEntryModule,
      ),
  },
  {
    path: "app",
    component: AppLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadChildren: () =>
          import("./modules/dashboard/dashboard.module").then(
            (m) => m.DashboardModule,
          ),
      },
      {
        path: "workflow",
        canActivate: [RoleGuard],
        data: { roles: ["ORGANIZER", "ADMIN"] },
        loadChildren: () =>
          import("./modules/conversational-workflow/conversational-workflow.module").then(
            (m) => m.ConversationalWorkflowModule,
          ),
      },
      {
        path: "organizer",
        canActivate: [RoleGuard],
        data: { roles: ["ORGANIZER", "ADMIN"] },
        loadChildren: () =>
          import("./modules/organizer/organizer.module").then(
            (m) => m.OrganizerModule,
          ),
      },
      {
        path: "volunteer",
        canActivate: [RoleGuard],
        data: { roles: ["VOLUNTEER"] },
        loadChildren: () =>
          import("./modules/volunteer/volunteer.module").then(
            (m) => m.VolunteerModule,
          ),
      },
      {
        path: "student",
        canActivate: [RoleGuard],
        data: { roles: ["STUDENT"] },
        loadChildren: () =>
          import("./modules/student/student.module").then(
            (m) => m.StudentModule,
          ),
      },
      {
        path: "admin",
        canActivate: [RoleGuard],
        data: { roles: ["ADMIN"] },
        loadChildren: () =>
          import("./modules/admin/admin.module").then((m) => m.AdminModule),
      },
      {
        path: "analytics",
        canActivate: [RoleGuard],
        data: { roles: ["ORGANIZER", "ADMIN"] },
        loadChildren: () =>
          import("./modules/analytics/analytics.module").then(
            (m) => m.AnalyticsModule,
          ),
      },
      {
        path: "attendance",
        canActivate: [RoleGuard],
        data: { roles: ["ORGANIZER", "VOLUNTEER"] },
        loadChildren: () =>
          import("./modules/attendance/attendance.module").then(
            (m) => m.AttendanceModule,
          ),
      },
      {
        path: "notifications",
        loadChildren: () =>
          import("./modules/notifications/notifications.module").then(
            (m) => m.NotificationsModule,
          ),
      },
      {
        path: "reports",
        canActivate: [RoleGuard],
        data: { roles: ["ORGANIZER", "ADMIN"] },
        loadChildren: () =>
          import("./modules/reports/reports.module").then(
            (m) => m.ReportsModule,
          ),
      },
    ],
  },
  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { scrollPositionRestoration: "enabled" }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
