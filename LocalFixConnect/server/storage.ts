import {
  users,
  providers,
  services,
  bookings,
  reviews,
  messages,
  type User,
  type UpsertUser,
  type Provider,
  type InsertProvider,
  type Service,
  type InsertService,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
  type Message,
  type InsertMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, sql, like, or } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Provider operations
  createProvider(provider: InsertProvider): Promise<Provider>;
  getProvider(id: string): Promise<Provider | undefined>;
  getProviderByUserId(userId: string): Promise<Provider | undefined>;
  updateProviderStatus(id: string, status: 'pending' | 'approved' | 'rejected'): Promise<Provider>;
  getProviders(filters?: { category?: string; status?: string }): Promise<Provider[]>;
  
  // Service operations
  createService(service: InsertService): Promise<Service>;
  getServices(filters?: { category?: string; providerId?: string }): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  updateService(id: string, updates: Partial<InsertService>): Promise<Service>;
  deleteService(id: string): Promise<void>;
  
  // Booking operations
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBooking(id: string): Promise<Booking | undefined>;
  getBookings(filters?: { customerId?: string; providerId?: string; status?: string }): Promise<Booking[]>;
  updateBookingStatus(id: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled'): Promise<Booking>;
  
  // Review operations
  createReview(review: InsertReview): Promise<Review>;
  getReviews(providerId: string): Promise<Review[]>;
  deleteReview(id: string): Promise<void>;
  getReviewStats(providerId: string): Promise<{ averageRating: number; totalReviews: number }>;
  
  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(bookingId: string): Promise<Message[]>;
  markMessageAsRead(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Provider operations
  async createProvider(providerData: InsertProvider): Promise<Provider> {
    const [provider] = await db.insert(providers).values(providerData).returning();
    return provider;
  }

  async getProvider(id: string): Promise<Provider | undefined> {
    const [provider] = await db.select().from(providers).where(eq(providers.id, id));
    return provider;
  }

  async getProviderByUserId(userId: string): Promise<Provider | undefined> {
    const [provider] = await db.select().from(providers).where(eq(providers.userId, userId));
    return provider;
  }

  async updateProviderStatus(id: string, status: 'pending' | 'approved' | 'rejected'): Promise<Provider> {
    const [provider] = await db
      .update(providers)
      .set({ status, updatedAt: new Date() })
      .where(eq(providers.id, id))
      .returning();
    return provider;
  }

  async getProviders(filters?: { category?: string; status?: string }): Promise<Provider[]> {
    let queryBuilder = db
      .select({
        id: providers.id,
        userId: providers.userId,
        businessName: providers.businessName,
        description: providers.description,
        specialties: providers.specialties,
        hourlyRate: providers.hourlyRate,
        yearsExperience: providers.yearsExperience,
        licenseNumber: providers.licenseNumber,
        status: providers.status,
        availability: providers.availability,
        serviceRadius: providers.serviceRadius,
        createdAt: providers.createdAt,
        updatedAt: providers.updatedAt,
        user: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        }
      })
      .from(providers)
      .leftJoin(users, eq(providers.userId, users.id));

    if (filters?.status) {
      return await queryBuilder.where(eq(providers.status, filters.status as any));
    }

    return await queryBuilder;
  }

  // Service operations
  async createService(serviceData: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(serviceData).returning();
    return service;
  }

  async getServices(filters?: { category?: string; providerId?: string }): Promise<Service[]> {
    const conditions = [eq(services.isActive, true)];

    if (filters?.category) {
      conditions.push(eq(services.category, filters.category as any));
    }

    if (filters?.providerId) {
      conditions.push(eq(services.providerId, filters.providerId));
    }

    return await db
      .select()
      .from(services)
      .where(and(...conditions))
      .orderBy(asc(services.title));
  }

  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service> {
    const [service] = await db
      .update(services)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning();
    return service;
  }

  async deleteService(id: string): Promise<void> {
    await db.update(services).set({ isActive: false }).where(eq(services.id, id));
  }

  // Booking operations
  async createBooking(bookingData: InsertBooking): Promise<Booking> {
    const [booking] = await db.insert(bookings).values(bookingData).returning();
    return booking;
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async getBookings(filters?: { customerId?: string; providerId?: string; status?: string }): Promise<Booking[]> {
    let query = db
      .select({
        id: bookings.id,
        customerId: bookings.customerId,
        providerId: bookings.providerId,
        serviceId: bookings.serviceId,
        scheduledDate: bookings.scheduledDate,
        status: bookings.status,
        customerNotes: bookings.customerNotes,
        providerNotes: bookings.providerNotes,
        totalPrice: bookings.totalPrice,
        createdAt: bookings.createdAt,
        updatedAt: bookings.updatedAt,
        customer: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          phone: users.phone,
        },
        service: {
          id: services.id,
          title: services.title,
          description: services.description,
          category: services.category,
          price: services.price,
        }
      })
      .from(bookings)
      .leftJoin(users, eq(bookings.customerId, users.id))
      .leftJoin(services, eq(bookings.serviceId, services.id));

    const conditions = [];
    
    if (filters?.customerId) {
      conditions.push(eq(bookings.customerId, filters.customerId));
    }
    
    if (filters?.providerId) {
      conditions.push(eq(bookings.providerId, filters.providerId));
    }
    
    if (filters?.status) {
      conditions.push(eq(bookings.status, filters.status as any));
    }

    if (conditions.length > 0) {
      return await query.where(and(...conditions)).orderBy(desc(bookings.createdAt));
    }

    return await query.orderBy(desc(bookings.createdAt));
  }

  async updateBookingStatus(id: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled'): Promise<Booking> {
    const [booking] = await db
      .update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }

  // Review operations
  async createReview(reviewData: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(reviewData).returning();
    return review;
  }

  async getReviews(providerId: string): Promise<Review[]> {
    return db
      .select({
        id: reviews.id,
        bookingId: reviews.bookingId,
        customerId: reviews.customerId,
        providerId: reviews.providerId,
        rating: reviews.rating,
        comment: reviews.comment,
        createdAt: reviews.createdAt,
        customer: {
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        }
      })
      .from(reviews)
      .leftJoin(users, eq(reviews.customerId, users.id))
      .where(eq(reviews.providerId, providerId))
      .orderBy(desc(reviews.createdAt));
  }

  async deleteReview(id: string): Promise<void> {
    await db.delete(reviews).where(eq(reviews.id, id));
  }

  async getReviewStats(providerId: string): Promise<{ averageRating: number; totalReviews: number }> {
    const [stats] = await db
      .select({
        averageRating: sql<number>`COALESCE(AVG(${reviews.rating}), 0)`,
        totalReviews: sql<number>`COUNT(*)`,
      })
      .from(reviews)
      .where(eq(reviews.providerId, providerId));

    return {
      averageRating: Math.round((stats?.averageRating || 0) * 10) / 10,
      totalReviews: stats?.totalReviews || 0,
    };
  }

  // Message operations
  async createMessage(messageData: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(messageData).returning();
    return message;
  }

  async getMessages(bookingId: string): Promise<Message[]> {
    return db
      .select({
        id: messages.id,
        bookingId: messages.bookingId,
        senderId: messages.senderId,
        receiverId: messages.receiverId,
        content: messages.content,
        isRead: messages.isRead,
        createdAt: messages.createdAt,
        sender: {
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        }
      })
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .where(eq(messages.bookingId, bookingId))
      .orderBy(asc(messages.createdAt));
  }

  async markMessageAsRead(id: string): Promise<void> {
    await db.update(messages).set({ isRead: true }).where(eq(messages.id, id));
  }
}

export const storage = new DatabaseStorage();
