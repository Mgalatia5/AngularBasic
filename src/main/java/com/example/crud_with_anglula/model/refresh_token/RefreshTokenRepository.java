package com.example.crud_with_anglula.model.refresh_token;

import com.example.crud_with_anglula.model.user.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    Optional<RefreshToken> findByToken(String token);


//    @Modifying
//    @Transactional
//    @Query("""
//    DELETE FROM RefreshToken rt
//    WHERE rt.user.id = :userId
//    AND rt.id NOT IN (
//        SELECT rt2.id FROM RefreshToken rt2
//        WHERE rt2.user.id = :userId
//        ORDER BY rt2.expiryDate DESC
//        LIMIT :limit
//    )
//""")
@Modifying
@Transactional
@Query(value = """
    DELETE FROM refresh_tokens
    WHERE user_id = :userId
    AND id IN (
        SELECT id FROM (
            SELECT id
            FROM refresh_tokens
            WHERE user_id = :userId
            ORDER BY expiry_date DESC
            LIMIT 18446744073709551615 OFFSET :limit
        ) AS t
    )
""", nativeQuery = true)
    void deleteOldRefreshTokens(@Param("userId") Long userId, @Param("limit") int limit);


}
