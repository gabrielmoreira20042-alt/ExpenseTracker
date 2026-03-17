package com.example.expensetracker.dto;

import java.math.BigDecimal;

public class DashboardStats {

    private long totalExpenses;
    private long pendingExpenses;
    private long approvedExpenses;
    private long rejectedExpenses;
    private BigDecimal totalApprovedAmount;

    public DashboardStats() {}

    private DashboardStats(Builder b) {
        this.totalExpenses       = b.totalExpenses;
        this.pendingExpenses     = b.pendingExpenses;
        this.approvedExpenses    = b.approvedExpenses;
        this.rejectedExpenses    = b.rejectedExpenses;
        this.totalApprovedAmount = b.totalApprovedAmount;
    }

    public long getTotalExpenses()            { return totalExpenses; }
    public long getPendingExpenses()          { return pendingExpenses; }
    public long getApprovedExpenses()         { return approvedExpenses; }
    public long getRejectedExpenses()         { return rejectedExpenses; }
    public BigDecimal getTotalApprovedAmount(){ return totalApprovedAmount; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private long totalExpenses, pendingExpenses, approvedExpenses, rejectedExpenses;
        private BigDecimal totalApprovedAmount;

        public Builder totalExpenses(long v)              { this.totalExpenses       = v; return this; }
        public Builder pendingExpenses(long v)            { this.pendingExpenses     = v; return this; }
        public Builder approvedExpenses(long v)           { this.approvedExpenses    = v; return this; }
        public Builder rejectedExpenses(long v)           { this.rejectedExpenses    = v; return this; }
        public Builder totalApprovedAmount(BigDecimal v)  { this.totalApprovedAmount = v; return this; }
        public DashboardStats build()                     { return new DashboardStats(this); }
    }
}
