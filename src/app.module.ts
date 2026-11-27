import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { LocationsModule } from "./locations/locations.module";
import { CategoriesModule } from "./categories/categories.module";
import { BusinessesModule } from "./businesses/businesses.module";
import { EnquiriesModule } from "./enquiries/enquiries.module";
import { ReviewsModule } from "./reviews/reviews.module";
import { AdminModule } from "./admin/admin.module";
import { CmsModule } from "./cms/cms.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { WalletModule } from "./wallet/wallet.module";
import { PlansModule } from "./plans/plans.module";
import { PaymentsModule } from "./payments/payments.module";
import { HelpCenterModule } from "./help-center/help-center.module";
import { HealthController } from "./health/health.controller";

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    UsersModule,
    LocationsModule,
    CategoriesModule,
    BusinessesModule,
    EnquiriesModule,
    ReviewsModule,
    AdminModule,
    CmsModule,
    NotificationsModule,
    WalletModule,
    PlansModule,
    PaymentsModule,
    HelpCenterModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
