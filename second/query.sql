use testdb;

SET STATISTICS TIME ON;
GO

WITH SubdivisionTree AS (
    SELECT subdivisions.id sub_id, subdivisions.name sub_name, subdivisions.parent_id, 0 AS sub_level
    FROM subdivisions
    JOIN collaborators ON subdivisions.id = collaborators.subdivision_id
    WHERE collaborators.id = 710253
    
    UNION ALL

    SELECT subdivisions.id, subdivisions.name, subdivisions.parent_id, SubdivisionTree.sub_level + 1 FROM subdivisions
    JOIN SubdivisionTree ON subdivisions.parent_id = SubdivisionTree.sub_id
)

SELECT 
    collaborators.id,
    collaborators.name,
    SubdivisionTree.sub_name,
    SubdivisionTree.sub_id,
    SubdivisionTree.sub_level,
    colls_count
FROM collaborators
JOIN SubdivisionTree 
    ON collaborators.subdivision_id = SubdivisionTree.sub_id 
    AND collaborators.age < 40
    AND collaborators.id != 710253
    AND SubdivisionTree.sub_id NOT IN (100055, 100059)
JOIN(
    SELECT subdivision_id, COUNT(*) AS colls_count 
    FROM collaborators
    GROUP BY subdivision_id
) subdivision_collaborators_cont ON SubdivisionTree.sub_id = subdivision_collaborators_cont.subdivision_id
ORDER BY SubdivisionTree.sub_level;

SET STATISTICS TIME OFF;
GO

