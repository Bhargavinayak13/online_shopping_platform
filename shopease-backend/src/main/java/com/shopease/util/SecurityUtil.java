// package com.shopease.util;

// import com.shopease.entity.User;
// import com.shopease.security.CustomUserDetailsService;
// import lombok.RequiredArgsConstructor;
// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.stereotype.Component;

// @Component
// @RequiredArgsConstructor
// public class SecurityUtil {

//     private final CustomUserDetailsService userDetailsService;

//     public User getCurrentUser() {
//         Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
//         if (authentication == null || !authentication.isAuthenticated()) {
//             return null;
//         }
//         return userDetailsService.getCurrentUser(authentication.getName());
//     }

//     public Long getCurrentUserId() {
//         User user = getCurrentUser();
//         return user != null ? user.getId() : null;
//     }
// }

// package com.shopease.util;

// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.stereotype.Component;

// @Component
// public class SecurityUtil {

//     public Long getCurrentUserId() {
//         Authentication auth = SecurityContextHolder.getContext().getAuthentication();

//         if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
//             return null;
//         }

//         Object principal = auth.getPrincipal();
//         if (principal instanceof UserDetails userDetails) {
//             try {
//                 return (Long) userDetails.getClass().getMethod("getId").invoke(userDetails);
//             } catch (Exception e) {
//                 return null;
//             }
//         }

//         return null;
//     }
// }
// package com.shopease.util;

// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.stereotype.Component;

// @Component
// public class SecurityUtil {

//     public Long getCurrentUserId() {
//         Authentication auth = SecurityContextHolder.getContext().getAuthentication();

//         if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
//             return null;
//         }

//         Object principal = auth.getPrincipal();
//         if (principal instanceof UserDetails userDetails) {
//             try {
//                 return (Long) userDetails.getClass().getMethod("getId").invoke(userDetails);
//             } catch (Exception e) {
//                 return null;
//             }
//         }

//         return null;
//     }
// }
package com.shopease.util;

import com.shopease.security.CustomUserPrincipal;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class SecurityUtil {

    public Long getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return null;
        }

        Object principal = auth.getPrincipal();
        if (principal instanceof CustomUserPrincipal customUserPrincipal) {
            return customUserPrincipal.getId();
        }

        return null;
    }
}